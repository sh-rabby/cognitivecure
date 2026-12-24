/**
 * Cognitive Cure — Google Apps Script Backend
 * (Date & Time Appointment Slot Locking + Multi-Client Live Google Reviews Sync)
 *
 * DEPLOYMENT STEPS:
 * 1. Open https://sheets.new and create a Google Sheet (e.g., "Cognitive Cure Appointments").
 * 2. Go to Extensions -> Apps Script.
 * 3. Replace all code in Code.gs with this script and save (Ctrl+S).
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Authorize when prompted and copy the Web App URL.
 * 6. Paste that URL into `booking.googleScriptUrl` inside `src/data/data.js`.
 *
 * LIVE GOOGLE REVIEWS SETUP (ONE KEY WORKS FOR ALL YOUR CLIENTS):
 * - In Google Cloud Console (your own Gmail), enable "Places API (New)" and create 1 API key.
 * - In Apps Script -> Project Settings -> Script Properties, add:
 *   - `PLACES_API_KEY`: Your Google Cloud Places API key
 * - Optional: add `PLACE_ID` or let `src/data/data.js` pass `googlePlaceQuery` automatically!
 * - Any new reviews fetched from Google are automatically archived into the "Reviews" sheet tab
 *   so existing + new reviews accumulate without losing older ones.
 */

const SHEET_NAME = 'Appointments';
const REVIEWS_SHEET_NAME = 'Reviews';

const HEADERS = [
  'Timestamp (BD)',
  'Booking ID',
  'Date',
  'Day',
  'Time Slot',
  'Patient Name',
  'Phone',
  'Age',
  'Visit Type',
  'Service',
  'Chamber',
  'Notes',
  'Status',
];

const REVIEW_HEADERS = [
  'Reviewer Name',
  'Rating',
  'Relative Time',
  'Comment',
  'Photo URL',
  'Visible (TRUE/FALSE)',
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setBackground('#5E8377')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.getRange('C:C').setNumberFormat('@');
    sheet.getRange('G:G').setNumberFormat('@');
  }
  return sheet;
}

function getOrCreateReviewsSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(REVIEWS_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(REVIEWS_SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(REVIEW_HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, REVIEW_HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setBackground('#5E8377')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function normalizeDateCell_(val) {
  if (!val) return '';
  if (Object.prototype.toString.call(val) === '[object Date]') {
    return Utilities.formatDate(val, 'Asia/Dhaka', 'yyyy-MM-dd');
  }
  return String(val).replace(/^'/, '').trim().slice(0, 10);
}

function parseSlotMinutes_(slotLabel) {
  const match = String(slotLabel || '')
    .trim()
    .match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 9999;
  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + mins;
}

function getWeekdayLabel_(dateStr) {
  const parts = String(dateStr || '').split('-');
  if (parts.length !== 3) return '';
  const dt = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[dt.getUTCDay()] || '';
}

function getBookedSlotsForDate_(sheet, targetDate, targetChamber) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];

  const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  const booked = [];

  for (let i = 0; i < rows.length; i++) {
    const rowDate = normalizeDateCell_(rows[i][2]);
    const rowSlot = String(rows[i][4] || '').trim();
    const rowChamber = String(rows[i][10] || '').trim();
    const rowStatus = String(rows[i][12] || 'Confirmed').trim().toLowerCase();

    if (rowStatus === 'cancelled') continue;
    if (rowDate !== targetDate) continue;
    if (targetChamber && rowChamber && rowChamber !== targetChamber) continue;

    if (rowSlot && booked.indexOf(rowSlot) === -1) {
      booked.push(rowSlot);
    }
  }

  return booked;
}

function sortAppointmentsByDateAndTime_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 3) return;

  const range = sheet.getRange(2, 1, lastRow - 1, HEADERS.length);
  const values = range.getValues();

  values.sort(function (a, b) {
    const dateA = normalizeDateCell_(a[2]);
    const dateB = normalizeDateCell_(b[2]);
    if (dateA !== dateB) return dateA < dateB ? -1 : 1;
    return parseSlotMinutes_(a[4]) - parseSlotMinutes_(b[4]);
  });

  range.setValues(values);
}

/**
 * Resolves a Place ID from a text query using Places API (New) and caches it for 24h.
 */
function resolvePlaceId_(apiKey, placeQuery) {
  if (!apiKey || !placeQuery) return '';
  const cache = CacheService.getScriptCache();
  const cacheKey = 'PLACE_ID_' + Utilities.base64Encode(placeQuery).slice(0, 60);
  const cachedId = cache.get(cacheKey);
  if (cachedId) return cachedId;

  const resp = UrlFetchApp.fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'post',
    contentType: 'application/json',
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.id,places.displayName',
    },
    payload: JSON.stringify({ textQuery: placeQuery }),
    muteHttpExceptions: true,
  });

  if (resp.getResponseCode() === 200) {
    const data = JSON.parse(resp.getContentText());
    const foundId = data.places && data.places[0] && data.places[0].id;
    if (foundId) {
      cache.put(cacheKey, foundId, 86400);
      return foundId;
    }
  }
  return '';
}

/**
 * Reads visible reviews from the "Reviews" sheet tab and optionally merges newly fetched
 * Google Places reviews without duplicating existing rows.
 */
function syncAndReadReviewsSheet_(incomingReviews) {
  const revSheet = getOrCreateReviewsSheet_();
  const lastRow = revSheet.getLastRow();
  const existingRows =
    lastRow >= 2 ? revSheet.getRange(2, 1, lastRow - 1, REVIEW_HEADERS.length).getValues() : [];

  const seenKeys = {};
  for (let i = 0; i < existingRows.length; i++) {
    const k = (String(existingRows[i][0] || '') + '::' + String(existingRows[i][3] || '').slice(0, 40)).toLowerCase();
    seenKeys[k] = true;
  }

  if (Array.isArray(incomingReviews) && incomingReviews.length > 0) {
    for (let j = 0; j < incomingReviews.length; j++) {
      const r = incomingReviews[j];
      const k = (String(r.author || '') + '::' + String(r.text || '').slice(0, 40)).toLowerCase();
      if (!seenKeys[k] && r.text) {
        revSheet.appendRow([
          r.author,
          r.rating,
          r.relativeTime,
          r.text,
          r.authorPhoto || '',
          'TRUE',
        ]);
        seenKeys[k] = true;
      }
    }
  }

  const updatedLast = revSheet.getLastRow();
  if (updatedLast < 2) return [];
  const allRows = revSheet.getRange(2, 1, updatedLast - 1, REVIEW_HEADERS.length).getValues();
  const result = [];

  // Return newest rows first
  for (let idx = allRows.length - 1; idx >= 0; idx--) {
    const visible = String(allRows[idx][5] === '' ? 'TRUE' : allRows[idx][5]).toUpperCase() !== 'FALSE';
    const comment = String(allRows[idx][3] || '').trim();
    if (!visible || !comment) continue;
    result.push({
      id: 'rev-' + idx,
      author: String(allRows[idx][0] || 'Verified Patient').trim(),
      rating: Number(allRows[idx][1] || 5),
      relativeTime: String(allRows[idx][2] || 'Google Review').trim(),
      text: comment,
      authorPhoto: String(allRows[idx][4] || '').trim(),
    });
  }

  return result;
}

/**
 * Fetches live Google rating, live review count (46 -> 47 -> 48...), and newest reviews
 * via Places API (v1), archives new reviews into the "Reviews" sheet, and returns the combined list.
 */
function handleGetReviews_(placeIdParam, placeQueryParam) {
  const cacheKey =
    'REVIEWS_' + Utilities.base64Encode(placeIdParam || placeQueryParam || 'default').slice(0, 50);
  const cache = CacheService.getScriptCache();
  const cached = cache.get(cacheKey);
  if (cached) {
    return ContentService.createTextOutput(cached).setMimeType(
      ContentService.MimeType.JSON
    );
  }

  const props = PropertiesService.getScriptProperties();
  const apiKey = props.getProperty('PLACES_API_KEY');
  let placeId = placeIdParam || props.getProperty('PLACE_ID') || '';
  const placeQuery = placeQueryParam || props.getProperty('PLACE_QUERY') || '';

  if (apiKey && !placeId && placeQuery) {
    placeId = resolvePlaceId_(apiKey, placeQuery);
  }

  let liveRating = 5.0;
  let liveCount = 46;
  let googleReviews = [];
  let source = 'sheet';

  if (apiKey && placeId) {
    try {
      const url =
        'https://places.googleapis.com/v1/places/' +
        encodeURIComponent(placeId) +
        '?fields=rating,userRatingCount,reviews';
      const resp = UrlFetchApp.fetch(url, {
        method: 'get',
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'rating,userRatingCount,reviews',
        },
        muteHttpExceptions: true,
      });

      if (resp.getResponseCode() === 200) {
        const json = JSON.parse(resp.getContentText());
        liveRating = Number(json.rating || 5.0);
        liveCount = Number(json.userRatingCount || 46);
        source = 'google_places';
        googleReviews = (json.reviews || [])
          .map(function (r, idx) {
            return {
              id: 'g-' + idx,
              author: (r.authorAttribution && r.authorAttribution.displayName) || 'Google Patient',
              authorPhoto: (r.authorAttribution && r.authorAttribution.photoUri) || '',
              rating: Number(r.rating || 5),
              relativeTime: r.relativePublishTimeDescription || 'Recent',
              text: (r.text && r.text.text) || (r.originalText && r.originalText.text) || '',
            };
          })
          .filter(function (item) {
            return item.text;
          });
      }
    } catch (_) {
      // Continue using sheet archive
    }
  }

  const mergedReviews = syncAndReadReviewsSheet_(googleReviews);

  const payload = {
    ok: true,
    source: source,
    rating: liveRating,
    totalReviews: Math.max(liveCount, mergedReviews.length),
    reviews: mergedReviews,
  };

  const serialized = JSON.stringify(payload);
  cache.put(cacheKey, serialized, 1800);
  return ContentService.createTextOutput(serialized).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * GET ?action=reviews[&placeId=...&placeQuery=...] OR ?date=YYYY-MM-DD[&chamber=...]
 */
function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    if (String(params.action || '').toLowerCase() === 'reviews') {
      return handleGetReviews_(
        String(params.placeId || '').trim(),
        String(params.placeQuery || '').trim()
      );
    }

    const date = String(params.date || '').trim();
    const chamber = String(params.chamber || '').trim();

    if (!date) {
      return jsonResponse_({
        ok: false,
        error: 'MISSING_DATE',
        message: 'Query parameter "date" (YYYY-MM-DD) is required.',
        bookedSlots: [],
      });
    }

    const sheet = getOrCreateSheet_();
    const bookedSlots = getBookedSlotsForDate_(sheet, date, chamber);

    return jsonResponse_({
      ok: true,
      date: date,
      chamber: chamber || null,
      bookedSlots: bookedSlots,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: 'SERVER_ERROR',
      message: err.message || String(err),
      bookedSlots: [],
    });
  }
}

/**
 * POST JSON body:
 * { date, timeSlot, patientName, phone, age, visitType, service, chamber, notes }
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    let data = {};
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const date = String(data.date || '').trim();
    const timeSlot = String(data.timeSlot || '').trim();
    const patientName = String(data.patientName || '').trim();
    const phone = String(data.phone || '').trim();
    const age = String(data.age || '').trim();
    const visitType = String(data.visitType || 'In-Person Chamber').trim();
    const service = String(data.service || 'General Consultation').trim();
    const chamber = String(data.chamber || '').trim();
    const notes = String(data.notes || '').trim();

    if (!date || !timeSlot || !patientName || !phone) {
      return jsonResponse_({
        ok: false,
        error: 'MISSING_FIELDS',
        message: 'Date, timeSlot, patientName, and phone are required.',
      });
    }

    const sheet = getOrCreateSheet_();
    const alreadyBooked = getBookedSlotsForDate_(sheet, date, chamber);

    if (alreadyBooked.indexOf(timeSlot) !== -1) {
      return jsonResponse_({
        ok: false,
        error: 'SLOT_ALREADY_BOOKED',
        message: 'The ' + timeSlot + ' slot on ' + date + ' has just been booked. Please pick another time.',
        bookedSlots: alreadyBooked,
      });
    }

    const nowBd = Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyyy-MM-dd HH:mm:ss');
    const bookingId = 'CC-' + Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyMMdd-HHmmss');
    const dayLabel = getWeekdayLabel_(date);

    sheet.appendRow([
      nowBd,
      bookingId,
      "'" + date,
      dayLabel,
      timeSlot,
      patientName,
      "'" + phone,
      age,
      visitType,
      service,
      chamber,
      notes,
      'Confirmed',
    ]);

    sortAppointmentsByDateAndTime_(sheet);
    const updatedBooked = getBookedSlotsForDate_(sheet, date, chamber);

    return jsonResponse_({
      ok: true,
      bookingId: bookingId,
      date: date,
      day: dayLabel,
      timeSlot: timeSlot,
      bookedSlots: updatedBooked,
      message: 'Appointment saved and slot locked.',
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: 'SERVER_ERROR',
      message: err.message || String(err),
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {
      // Lock was not acquired
    }
  }
}
