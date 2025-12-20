const Returns = () => {
  return (
    <div className="pt-28 px-6 md:px-20 min-h-screen bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">Returns & Exchange Policy</h1>
      <p className="text-gray-600 mb-10 max-w-3xl">
        Our return and exchange policy is designed to ensure a smooth and fair
        experience for every customer.
      </p>

      <div className="grid gap-6 max-w-3xl">
        <div className="bg-white border rounded-2xl p-6 hover:shadow-md transition">
          <h2 className="font-semibold mb-3">Return Eligibility</h2>
          <ul className="list-disc list-inside text-gray-600 text-sm space-y-2">
            <li>Return window: 7 days from delivery</li>
            <li>Product must be unused and unworn</li>
            <li>Original packaging and invoice required</li>
          </ul>
        </div>

        <div className="bg-white border rounded-2xl p-6 hover:shadow-md transition">
          <h2 className="font-semibold mb-3">Exchange Policy</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Exchanges are allowed only for size issues. Customized products are
            not eligible for exchange unless there is a manufacturing defect.
          </p>
        </div>

        <div className="bg-white border rounded-2xl p-6 hover:shadow-md transition">
          <h2 className="font-semibold mb-3">Refund Process</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Approved refunds are processed within 5–7 business days and credited
            to the original payment method.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Returns;
