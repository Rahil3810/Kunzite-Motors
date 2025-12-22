export const metadata = { title: 'Refund Policy - Kunzite Motors' };

export default function RefundPolicy() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Refund Policy</h1>
      <p className="text-slate-700 mb-4">This page explains refunds related to payments made through Kunzite Motors.</p>

      <h2 className="text-xl font-semibold mb-2">Booking / Reservation Amount</h2>
      <p className="text-slate-700 mb-4">The booking or reservation amount confirms your intent to inspect a vehicle. Refunds for booking amounts are handled according to the seller's stated policy and any applicable timelines. If a booking is cancelled prior to inspection, please contact the seller or our support to request a refund. Refunds may be subject to processing time and verification.</p>

      <h2 className="text-xl font-semibold mb-2">Inspection / Documentation Fee</h2>
      <p className="text-slate-700 mb-4">Inspection or documentation fees are used to cover independent inspection services and administrative work. These fees are refundable only if the service is not delivered as described or is cancelled under conditions set by the service provider. Contact support for assistance with inspection fee refunds.</p>

      <h2 className="text-xl font-semibold mb-2">How to request a refund</h2>
      <p className="text-slate-700 mb-4">To request a refund, contact the seller first. If you need help, contact our support at the Contact page and provide booking details and receipts.</p>

      <p className="text-sm text-slate-500">Final vehicle purchase, ownership transfer and remaining payment are completed offline and are not processed via this site.</p>
    </div>
  );
}
