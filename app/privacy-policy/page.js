export const metadata = { title: 'Privacy Policy - Kunzite Motors' };

export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
      <p className="text-slate-700 mb-4">We respect your privacy. This page explains how we collect and use data when you use Kunzite Motors.</p>

      <h2 className="text-xl font-semibold mb-2">What we collect</h2>
      <ul className="list-disc list-inside text-slate-700 mb-4">
        <li>Contact information you provide (name, email, phone) when registering or enquiring.</li>
        <li>Information about listings you view or interact with.</li>
      </ul>

      <h2 className="text-xl font-semibold mb-2">How we use data</h2>
      <p className="text-slate-700 mb-4">We use information to display listings, respond to enquiries, and to improve our services. We do not sell personal data to third parties.</p>

      <h2 className="text-xl font-semibold mb-2">Security</h2>
      <p className="text-slate-700 mb-4">We take reasonable measures to protect your information, but no internet service is completely secure. Contact us if you have privacy concerns.</p>

      <p className="text-sm text-slate-500">For further questions, see our <a href="/contact" className="text-slate-700 underline">Contact</a> page.</p>
    </div>
  );
}
