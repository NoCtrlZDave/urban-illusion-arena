export const BUSINESS = {
  name: 'Urban Illusion Arena',
  tagline: 'Lost in illusion, found in fun.',
  shortTagline: 'Lost in illusion, found in fun',
  operator: 'Urban Luxury Interior',
  phone: '07077014404',
  phoneDisplay: '0707 701 4404',
  whatsappNumber: '2347077014404',
  email: 'Urbanillusionzone@gmail.com',
  instagramHandle: '@urban_illusion_arena',
  instagramUrl: 'https://www.instagram.com/urban_illusion_arena/',
  facebookName: 'Urban Illusion Arena',
  facebookUrl: 'https://www.facebook.com/search/top?q=Urban%20Illusion%20Arena',
  addressLine: '#9 Mbari Street, Ikenegbu, Owerri, Imo State, Nigeria',
  city: 'Owerri, Imo State',
  mapQuery: '9 Mbari Street, Ikenegbu, Owerri, Imo State, Nigeria',
  mapEmbed: 'https://www.google.com/maps?q=9+Mbari+Street,+Ikenegbu,+Owerri,+Imo+State,+Nigeria&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=9+Mbari+Street%2C+Ikenegbu%2C+Owerri%2C+Imo+State%2C+Nigeria',
  hours: [
    { day: 'Monday', time: 'Closed', closed: true },
    { day: 'Tuesday', time: '10:00 AM – 5:00 PM', closed: false },
    { day: 'Wednesday', time: '10:00 AM – 5:00 PM', closed: false },
    { day: 'Thursday', time: '10:00 AM – 5:00 PM', closed: false },
    { day: 'Friday', time: '10:00 AM – 5:00 PM', closed: false },
    { day: 'Saturday', time: '10:00 AM – 5:00 PM', closed: false },
    { day: 'Sunday', time: '10:00 AM – 6:00 PM', closed: false },
  ],
  hoursSummary: 'Tue – Sat: 10:00 AM – 5:00 PM · Sun: 10:00 AM – 6:00 PM · Mon: Closed',
  price: 15000,
  priceDisplay: '₦15,000',
  tourDuration: 'Approximately one hour',
  bookingNote: 'Walk-ins welcome. Advance enquiries via WhatsApp. Payment at the venue.',
};

export const NAV = [
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Tickets', href: '#tickets' },
  { label: 'Visit Us', href: '#visit' },
];

export function formatDateForMessage(date) {
  if (!date) return '';
  const d = new Date(date + 'T00:00:00');
  return isNaN(d.getTime())
    ? date
    : d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export function buildWhatsAppText({ date, visitors, name }) {
  const formatted = formatDateForMessage(date);
  const parts = [
    'Hello Urban Illusion Arena, I would like to enquire about visiting the arena.',
  ];
  parts.push(formatted ? `My preferred visit date is ${formatted}.` : 'My preferred visit date is [please advise].');
  const count = visitors || '...';
  parts.push(`We are ${count} ${count === 1 || count === '1' ? 'visitor' : 'visitors'}.`);
  if (name && name.trim()) {
    parts.push(`My name is ${name.trim()}.`);
  }
  parts.push('Please share the booking details.');
  return parts.join(' ');
}

export function buildWhatsAppLink(enquiry) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(buildWhatsAppText(enquiry))}`;
}

export function formatNaira(amount) {
  return '₦' + amount.toLocaleString('en-NG');
}
