const FAQSection = () => {
  const listFAQItem = [
    {
      question: "What does “slicing” mean?",
      answer:
        "Slicing means breaking a page into reusable UI components, then rebuilding it using those components.",
    },
    {
      question: "Should we slice by section or by UI pattern?",
      answer:
        "Start by section, then extract repeated patterns like buttons, cards, badges, and layout wrappers.",
    },
    {
      question: "Can we change the design?",
      answer:
        "Yes. After slicing, you can theme it, add dark mode, or replace content as long as structure remains similar.",
    },
  ];
  return (
    <section className="section section--alt" id="faq">
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">FAQ</h2>
          <p className="section__subtitle">
            Each item can become its own component.
          </p>
        </div>

        <div className="faq">
          {listFAQItem.map((item, index) => (
            <details className="faq__item" key={index}>
              <summary className="faq__question">{item.question}</summary>
              <div className="faq__answer">{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
