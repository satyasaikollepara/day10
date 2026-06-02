import Card from "../Card/Card";
import Button from "../Button/Button";
import Badge from "../Badge/Badge";

function RelatedProducts() {
  const products = [
    {
      id: 1,
      name: "Adidas Sports Shoes",
      price: "₹2499",
      tag: "Popular",
    },
    {
      id: 2,
      name: "Puma Running Shoes",
      price: "₹2799",
      tag: "New",
    },
    {
      id: 3,
      name: "Reebok Sneakers",
      price: "₹2299",
      tag: "Sale",
    },
  ];

  const handleViewProduct = (productName) => {
    alert(`Viewing ${productName}`);
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      {products.map((product) => (
        <Card
          key={product.id}
          title={product.name}
          footer={
            <Button
              onClick={() =>
                handleViewProduct(product.name)
              }
            >
              View Product
            </Button>
          }
        >
          <Badge
            text={product.tag}
            color="blue"
          />

          <p
            style={{
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            {product.price}
          </p>

          <p>
            Premium quality footwear designed
            for comfort and performance.
          </p>
        </Card>
      ))}
    </div>
  );
}

export default RelatedProducts;