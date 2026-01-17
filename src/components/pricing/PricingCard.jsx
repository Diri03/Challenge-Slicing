import Button from "../ui/Button";
import Price from "../ui/Price";

const PricingCard = ({ tag, title, desc, price, items = [], link }) => {
  return (
    <article
      className={`price-card ${tag ? `price-card price-card--featured` : ``}`}
    >
      {tag ? <div className="price-card__tag">{tag}</div> : ""}
      <h3 className="price-card__title">{title}</h3>
      <p className="price-card__desc">{desc}</p>
      <Price currency="$" amount={price} period="/mo" />
      <ul className="list list--compact">
        {items.map((item, index) => (
          <li className="list__item" key={index}>
            <span className="check">✓</span> {item}
          </li>
        ))}
      </ul>
      <Button href="#" variant={tag ? `primary` : `secondary`} size="full">
        {link}
      </Button>
    </article>
  );
};

export default PricingCard;
