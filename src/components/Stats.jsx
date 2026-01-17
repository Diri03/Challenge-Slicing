const Stats = () => {
  const listStats = [
    {
      number: 3,
      label: "Page sections",
    },
    {
      number: 12,
      label: "Reusable components",
    },
    {
      number: 1,
      label: "CSS file",
    },
    {
      number: 0,
      label: "Dependencies",
    },
  ];

  return (
    <section className="stats">
      <div className="container">
        <div className="stats__grid">
          {listStats.map((item, index) => (
            <div className="stat" key={index}>
              <div className="stat__num">{item.number}</div>
              <div className="stat__label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
