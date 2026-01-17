const FAQItem = ({ question, answer }) => {
  return (
    <details className="faq__item">
      <summary className="faq__question">{question}</summary>
      <div className="faq__answer">{answer}</div>
    </details>
  );
};

export default FAQItem;
