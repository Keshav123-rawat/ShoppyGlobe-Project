function Quantity({
  qty,

  setQty,
}) {
  return (
    <div className="qty">
      <button onClick={() => qty > 1 && setQty(qty - 1)}>−</button>

      <span>{qty}</span>

      <button onClick={() => setQty(qty + 1)}>+</button>
    </div>
  );
}

export default Quantity;
