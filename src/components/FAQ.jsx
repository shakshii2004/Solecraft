import { useState } from "react";

const faqData = [
  {
    category: "Customization",
    items: [
      {
        q: "Can I customize every shoe on SoleCraft?",
        a: "Most lifestyle and performance sneakers on SoleCraft are customizable. Some limited editions may not support customization due to material constraints.",
      },
      {
        q: "What customization options are available?",
        a: "You can customize colors, sole styles, lace types, and selected shoe panels depending on the model.",
      },
    ],
  },
  {
    category: "Orders & Delivery",
    items: [
      {
        q: "How long does delivery take?",
        a: "Standard delivery takes 5–7 working days. Customized shoes may take up to 10 working days due to additional processing.",
      },
      {
        q: "Can I change my order after placing it?",
        a: "Orders can be modified only before they enter the production stage.",
      },
    ],
  },
  {
    category: "Payments",
    items: [
      {
        q: "What payment methods are accepted?",
        a: "We accept debit cards, credit cards, UPI, net banking, and wallets.",
      },
    ],
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(null);

  return (
    <div className="pt-28 px-6 md:px-20 min-h-screen bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
      <p className="text-gray-600 mb-10 max-w-3xl">
        Find answers to common questions about customization, orders, payments,
        and delivery on SoleCraft.
      </p>

      <div className="space-y-10 max-w-3xl">
        {faqData.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h2 className="text-xl font-semibold mb-4">
              {section.category}
            </h2>

            <div className="space-y-3">
              {section.items.map((item, index) => {
                const key = `${sectionIndex}-${index}`;
                return (
                  <div
                    key={key}
                    className="bg-white border rounded-xl p-5 cursor-pointer hover:shadow-md transition"
                    onClick={() => setOpen(open === key ? null : key)}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">{item.q}</h3>
                      <span className="text-xl">
                        {open === key ? "−" : "+"}
                      </span>
                    </div>
                    {open === key && (
                      <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
