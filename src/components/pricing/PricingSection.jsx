import PricingCard from "./PricingCard";

const PricingSection = () => {
  const listPricing = [
    {
      title: "Starter",
      desc: "For beginners who want a clean template.",
      price: 0,
      items: ["1 landing page", "Basic components", "Community access"],
      link: "Choose Starter",
    },
    {
      tag: "Most popular",
      title: "Pro",
      desc: "For students slicing weekly challenges.",
      price: 9,
      items: ["10 templates", "Component checklist", "Priority support"],
      link: "Choose Pro",
    },
    {
      title: "Team",
      desc: "For group practice and code reviews.",
      price: 29,
      items: ["Unlimited templates", "Team guidelines", "Review sessions"],
      link: "Choose Team",
    },
  ];
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">Pricing</h2>
          <p className="section__subtitle">
            Three cards with a highlighted plan. Great for component variants.
          </p>
        </div>

        <div className="grid grid--3">
          {listPricing.map((item, index) => (
            <PricingCard
              key={index}
              tag={item.tag}
              title={item.title}
              desc={item.desc}
              price={item.price}
              items={item.items}
              link={item.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
