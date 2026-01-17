const Price = ({ currency, amount, period }) => {
  return (
    <div className="price-card__price">
      <span className="price-card__currency">{currency}</span>
      <span className="price-card__amount">{amount}</span>
      <span className="price-card__period">{period}</span>
    </div>
  );
};

export default Price;
