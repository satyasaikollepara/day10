import Card from "../components/Card/Card";
import Button from "../components/Button/Button";
import Badge from "../components/Badge/Badge";

function ProductDashboard() {
  const handleBuy = () => {
    alert("Product Added To Cart");
  };

  return (
    <Card
      title="React Course"
      footer={<Badge text="Sale" color="red" />}
    >
      <h3>₹999</h3>

      <p>
        Learn React from basics to advanced concepts.
      </p>

      <Button onClick={handleBuy}>
        Buy Now
      </Button>
    </Card>
  );
}

export default ProductDashboard;