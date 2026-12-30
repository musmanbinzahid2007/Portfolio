import React from "react";
import "./FAQ.css";

const faqItems = [
  {
    question: "Where do you offer full-stack web development services?",
    answer:
      "I am based in Islamabad while studying Software Engineering at UET Taxila, with roots in Karachi. I work remotely with businesses, clinics, and founders in Karachi, Islamabad, Rawalpindi, and across Pakistan—with structured updates over WhatsApp, email, or video calls.",
  },
  {
    question: "What types of websites and web apps do you build?",
    answer:
      "I build responsive single-page landing pages, multi-page business websites, and custom full-stack web applications using HTML, CSS, JavaScript, React, Node.js, Fastify, Python, Socket.IO, and PostgreSQL. Real examples include My Virtual Clinic (a telehealth portal with Admin, Doctor, and Patient workflows) and Nightshade-Py (a Python source-code watermarking tool).",
  },
  {
    question: "How long does a typical website or full-stack project take?",
    answer:
      "Turnaround depends on scope and content readiness. A simple landing page typically takes 1–2 business days, a five-page mobile-responsive business website takes around 3–4 business days, and a custom full-stack web application takes about one week or more for complex features. I also provide two weeks of post-delivery observation and bug fixes.",
  },
  {
    question:
      "How do clients in Karachi, Islamabad, Rawalpindi, or other cities start a project?",
    answer:
      "Email m.usmanbinzahid2007@gmail.com or reach out via LinkedIn with your business goal, required pages or features, and preferred timeline. I reply within 24 hours with a clear scope breakdown, negotiable quote, and recommended approach before any work begins.",
  },
];

export default function FAQ({ theme }) {
  const headingColor = theme && theme.text ? theme.text : "#001C55";
  const bodyColor =
    theme && theme.secondaryText ? theme.secondaryText : "#5a6b8c";
  const borderColor =
    theme && theme.highlight ? theme.highlight : "rgba(0, 28, 85, 0.16)";

  return (
    <section className="portfolio-faq-section" id="faq">
      <h2 className="portfolio-faq-heading" style={{ color: headingColor }}>
        Frequently Asked Questions
      </h2>
      <div className="portfolio-faq-list">
        {faqItems.map((item) => (
          <details
            key={item.question}
            className="portfolio-faq-item"
            style={{ borderColor: borderColor }}
          >
            <summary
              className="portfolio-faq-question"
              style={{ color: headingColor }}
            >
              {item.question}
            </summary>
            <p className="portfolio-faq-answer" style={{ color: bodyColor }}>
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
