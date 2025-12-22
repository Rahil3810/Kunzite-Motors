export const metadata = { title: 'About Us - Kunzite Motors' };

export default function AboutUs() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">About Kunzite Motors</h1>
      <p className="text-slate-700 mb-6">Kunzite Motors is a trusted dealer of pre-owned vehicles across India. We help buyers find quality used cars with transparent inspections and clear ownership history.</p>

      <h2 className="text-2xl font-semibold mb-3">What we do</h2>
      <p className="text-slate-700 mb-6">We curate a selection of inspected, well-maintained vehicles from verified sellers and present them online so buyers can browse, compare and book inspections.</p>

      <h2 className="text-2xl font-semibold mb-3">How the process works</h2>
      <ol className="list-decimal list-inside text-slate-700 space-y-2 mb-6">
        <li><strong>Browse:</strong> Explore vehicle listings by brand, model, city and filters.</li>
        <li><strong>Book:</strong> Reserve a car online by paying a small booking amount.</li>
        <li><strong>Inspect:</strong> Schedule an inspection and verification with the seller.</li>
        <li><strong>Purchase:</strong> Final vehicle purchase, ownership transfer, and remaining payment are completed offline between buyer and seller.</li>
      </ol>

      <h2 className="text-2xl font-semibold mb-3">Trust and transparency</h2>
      <p className="text-slate-700 mb-6">Each listing includes seller contact details, vehicle condition notes and inspection records where available. We aim to be clear about what online payments cover and what is completed offline.</p>

      <p className="text-sm text-slate-500">If you have questions, visit our <a href="/contact" className="text-slate-700 underline">Contact</a> page.</p>
    </div>
  );
}
