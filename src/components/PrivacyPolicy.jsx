const PrivacyPolicy = () => {
  return (
    <div className="pt-28 px-6 md:px-20 min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Your privacy matters to us. This policy explains how SoleCraft
          collects, uses, and protects your personal information.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto space-y-6">

        <section className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-3">
            Information We Collect
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We collect essential information such as your name, email address,
            contact details, and order history to process purchases and provide
            a personalized shopping experience.
          </p>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-3">
            How Your Information Is Used
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Your information is used strictly for order fulfillment, customer
            support, account management, and improving our services. We do not
            misuse or exploit user data.
          </p>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-3">
            Data Protection & Security
          </h2>
          <p className="text-gray-700 leading-relaxed">
            SoleCraft follows industry-standard security practices to protect
            your data. All sensitive information is securely stored and access
            is limited to authorized personnel only.
          </p>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-3">
            Third-Party Sharing
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We do not sell, trade, or share your personal information with third
            parties. Data is shared only when required by law or for essential
            service operations.
          </p>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-3">
            Your Consent
          </h2>
          <p className="text-gray-700 leading-relaxed">
            By using SoleCraft, you agree to the collection and use of
            information in accordance with this privacy policy.
          </p>
        </section>

      </div>
    </div>
  );
};

export default PrivacyPolicy;
