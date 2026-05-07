export const siteContact = {
  phoneDisplay: '+208-6666-0112',
  phoneHref: 'tel:+20866660112',
  email: 'info@example.com',
  emailHref: 'mailto:info@example.com',
  topBarLocation: 'Elgin Street, 6391, Celina, Delaware',
  addressLines: ['Elgin Street, 6391', 'Celina, Delaware'],
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-0.1599%2C51.5007%2C-0.0932%2C51.5257&layer=mapnik&marker=51.5074%2C-0.1278',
};

export const siteWorkingHours = [
  { label: 'Mon to Fri', value: '08:00 - 11:00' },
  { label: 'Saturday', value: '08:00 - 11:00' },
  { label: 'Sunday', value: 'Closed' },
];

export const footerContactInfo = [
  {
    label: 'Address',
    value: siteContact.addressLines,
    icon: 'location',
  },
  {
    label: 'Email',
    value: [siteContact.email],
    icon: 'mail',
    href: siteContact.emailHref,
  },
  {
    label: 'Phone',
    value: [siteContact.phoneDisplay],
    icon: 'phone',
    href: siteContact.phoneHref,
  },
];
