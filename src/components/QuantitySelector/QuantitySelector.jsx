import { useState } from "react";
import Button from "../Button/Button";
import styles from "./QuantitySelector.module.css";

function QuantitySelector() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className={styles.container}>
      <Button
        onClick={() =>
          setQuantity((prev) =>
            prev > 1 ? prev - 1 : 1
          )
        }
      >
        -
      </Button>

      <span>{quantity}</span>

      <Button
        onClick={() =>
          setQuantity((prev) => prev + 1)
        }
      >
        +
      </Button>
    </div>
  );
}

export default QuantitySelector;