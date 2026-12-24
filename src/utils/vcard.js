/**
 * Generates and downloads a .vcf vCard contact file using data from data.js.
 */
export function downloadClinicVCard(clinicData) {
  const { brand, doctor, contact, chambers } = clinicData;
  const primaryChamber = chambers?.[0];
  const addressStr = primaryChamber?.addressLine || '';
  const cleanFileName = (brand?.name || 'clinic')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${doctor?.name || brand?.name}`,
    `N:${doctor?.lastName || ''};${doctor?.firstName || ''};;;`,
    `ORG:${brand?.name || ''}`,
    `TITLE:${doctor?.specialtyTitle || 'Psychiatrist & Mental Health Specialist'}`,
    contact?.phoneRaw ? `TEL;TYPE=CELL,VOICE:${contact.phoneRaw}` : '',
    contact?.whatsappDisplay ? `TEL;TYPE=WORK,MSG:${contact.whatsappDisplay}` : '',
    contact?.email ? `EMAIL;TYPE=INTERNET:${contact.email}` : '',
    addressStr ? `ADR;TYPE=WORK:;;${addressStr};Dhaka;;1219;Bangladesh` : '',
    brand?.websiteUrl ? `URL:${brand.websiteUrl}` : '',
    doctor?.credentials ? `NOTE:${doctor.credentials} | ${brand?.tagline || ''}` : '',
    'END:VCARD',
  ].filter(Boolean);

  const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${cleanFileName}-contact.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
