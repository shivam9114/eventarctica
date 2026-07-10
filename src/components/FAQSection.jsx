import { useState } from "react";

export default function FAQSection() {
  const faqs = [
    {
      question: "What is CodePen?",
      answer:
        "CodePen is an online development environment for front-end designers and developers."
    },
    {
      question: "Is CodePen free to use?",
      answer:
        "Yes, CodePen offers a free tier along with paid plans for advanced features."
    },
    {
      question: "Can I share my pens?",
      answer:
        "Absolutely. You can share your pens publicly or privately with others."
    },
    {
      question: "Why is responsive design important?",
      answer:
        "Responsive design ensures your website works seamlessly across devices and screen sizes."
    },
    {
      question: "What are the key principles of UI/UX design?",
      answer:
        "Clarity, consistency, accessibility, and visual hierarchy are essential principles to create intuitive and user-friendly interfaces."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(4);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <h2 className="faq-title">Frequently Asked Questions</h2>

      <div className="faq-list">
        {faqs.map((item, index) => (
          <div className="faq-item" key={index}>
            <button
              className="faq-question"
              onClick={() => toggle(index)}
            >
              <span>{item.question}</span>
              <span className="icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            <div
              className={`faq-answer ${
                activeIndex === index ? "open" : ""
              }`}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .faq-section {
          padding: 100px 8%;
          background: #ffffff;
        }

        .faq-title {
          text-align: center;
          font-size: 42px;
          font-weight: 600;
          margin-bottom: 70px;
          color: #111;
        }

        .faq-list {
          max-width: 900px;
          margin: 0 auto;
        }

        .faq-item {
          border-bottom: 1px solid #e0e0e0;
          padding: 18px 0;
        }

        .faq-question {
          width: 100%;
          background: none;
          border: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 20px;
          font-weight: 500;
          color: #000;
          cursor: pointer;
          padding: 0;
        }

        .faq-question .icon {
          font-size: 28px;
          line-height: 1;
          font-weight: 400;
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease;
        }

        .faq-answer.open {
          max-height: 200px;
       
        }

        .faq-answer p {
          font-size: 16px;
          line-height: 1.6;
          color: #444;
          max-width: 760px;
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .faq-title {
            font-size: 32px;
            margin-bottom: 40px;
          }

          .faq-question {
            font-size: 17px;
          }

          .faq-question .icon {
            font-size: 24px;
          }
        }
      `}</style>
    </section>
  );
}
