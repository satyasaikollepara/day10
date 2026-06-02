import { useState } from "react";

import Button from "../Button/Button";
import Badge from "../Badge/Badge";
import QuantitySelector from "../QuantitySelector/QuantitySelector";

function ProductInfo() {
  const [size, setSize] = useState("M");
  const [color, setColor] = useState("Black");

  const handleCart = () => {
    alert(
      `Product Added To Cart\n\nSize: ${size}\nColor: ${color}`
    );
  };

  return (
    <div>
      <Badge
        text="Best Seller"
        color="green"
      />

      <h1>Nike Running Shoes</h1>

      <h2>₹2999</h2>

      <p>
        Lightweight running shoes designed for comfort,
        durability, and everyday performance.
      </p>

      <h3>Select Size</h3>

      <select
        value={size}
        onChange={(e) => setSize(e.target.value)}
      >
        <option value="6">6</option>
        <option value="7">7</option>
        <option value="8">8</option>
        <option value="9">9</option>
        <option value="10">10</option>
      </select>

      <h3>Select Color</h3>

      <select
        value={color}
        onChange={(e) => setColor(e.target.value)}
      >
        <option value="Black">Black</option>
        <option value="White">White</option>
        <option value="Blue">Blue</option>
      </select>

      <br />
      <br />

      <QuantitySelector />

      <br />

      <Button onClick={handleCart}>
        Add To Cart
      </Button>
    </div>
  );
}

export default ProductInfo;