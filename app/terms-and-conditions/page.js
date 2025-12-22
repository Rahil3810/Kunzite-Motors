export const metadata = { title: 'Terms & Conditions - Kunzite Motors' };

export default function Terms() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Terms &amp; Conditions</h1>
      <p className="text-slate-700 mb-4">These terms govern the use of Kunzite Motors. By using the site you agree to these terms.</p>

      <h2 className="text-xl font-semibold mb-2">Listings and accuracy</h2>
      <p className="text-slate-700 mb-4">We strive to ensure listing information is accurate. Buyers should verify vehicle condition and documents during inspection before completing purchase.</p>

      <h2 className="text-xl font-semibold mb-2">Payments</h2>
      <p className="text-slate-700 mb-4">Payments made through the site cover booking/reservation and inspection/documentation fees as described on each listing. Final sale, ownership transfer and remaining payments are completed offline between buyer and seller.</p>

      <h2 className="text-xl font-semibold mb-2">Limitation of liability</h2>
      <p className="text-slate-700 mb-4">Kunzite Motors provides the platform to connect buyers and sellers. We are not liable for transactions completed offline between parties.</p>

      <p className="text-sm text-slate-500">Contact us at <a href="/contact" className="text-slate-700 underline">Contact</a> for questions about these terms.</p>
    </div>
  );
}
