export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/events', label: 'Explore Events', pageFile: 'EventsPage' },
  { path: '/upcoming', label: 'Upcoming Events', pageFile: 'UpcomingEventsPage' },
  { path: '/events/:id', label: 'Event Details', pageFile: 'EventDetailsPage' },
  { path: '/event-details', label: 'Event Details Demo', pageFile: 'EventDetailsPage' },
  { path: '/categories', label: 'Categories', pageFile: 'CategoriesPage' },
  { path: '/search', label: 'Search Results', pageFile: 'SearchPage' },
  { path: '/checkout', label: 'Checkout', pageFile: 'CheckoutPage' },
  { path: '/payment-status', label: 'Payment Status', pageFile: 'PaymentStatusPage' },
  { path: '/digital-ticket', label: 'Digital Ticket', pageFile: 'DigitalTicketPage' },
  { path: '/ticket/:id', label: 'Digital Ticket View', pageFile: 'DigitalTicketPage' },
  { path: '/refund', label: 'Refund / Return Ticket', pageFile: 'RefundPage' },
  { path: '/refund-tracking', label: 'Refund Tracking', pageFile: 'RefundTrackingPage' },
  { path: '/about', label: 'About Us', pageFile: 'AboutPage' },
  { path: '/contact', label: 'Contact Support', pageFile: 'ContactPage' },
  { path: '/faq', label: 'FAQ', pageFile: 'FaqPage' },
  { path: '/terms', label: 'Terms of Service', pageFile: 'TermsPage' },
  { path: '/privacy', label: 'Privacy Policy', pageFile: 'PrivacyPage' },
  { path: '/refund-policy', label: 'Refund Policy', pageFile: 'RefundPolicyPage' },
  // Role-based portals
  { path: '/admin', label: 'Super Admin Dashboard', pageFile: 'AdminDashboardPage' },
  { path: '/organizer', label: 'Event Organizer Dashboard', pageFile: 'OrganizerDashboardPage' },
  { path: '/staff', label: 'Staff QR Scanner', pageFile: 'StaffScannerPage' },
  { path: '/scanner', label: 'Gate QR Scanner', pageFile: 'StaffScannerPage' },
  { path: '/account', label: 'Customer Account', pageFile: 'CustomerAccountPage' },
  { path: '/customer', label: 'Customer Portal', pageFile: 'CustomerAccountPage' },
];
