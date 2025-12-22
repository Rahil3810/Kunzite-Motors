export const metadata = { title: 'Contact - Kunzite Motors' };

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p className="text-slate-700 mb-4">For enquiries, support or refunds, reach out to us:</p>
      <ul className="text-slate-700 list-disc list-inside">
        <li>Email: kunzitemotors@gmail.com</li>
        <li>Phone: +91 9187148611</li>
      </ul>
      <p className="text-sm text-slate-500 mt-4">We respond to support requests during business hours. For booking-specific issues include your booking reference and vehicle details.</p>
    </div>
  );
}
