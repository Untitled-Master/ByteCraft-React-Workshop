function SalesCard({ name, price, available }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Price: {price}</p>

      {available ? (
        <span style={{ color: "green" }}>In Stock</span>
      ) : (
        <span style={{ color: "red" }}>Out of Stock</span>
      )}
    </div>
  );
}

export default SalesCard;
