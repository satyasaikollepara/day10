import Card from "../Card/Card";
import Badge from "../Badge/Badge";

function ReviewSection() {
  const reviews = [
    {
      id: 1,
      name: "Rahul",
      rating: 5,
      comment:
        "Very comfortable and stylish shoes. Excellent quality.",
    },
    {
      id: 2,
      name: "Priya",
      rating: 4,
      comment:
        "Good product and worth the price. Delivery was quick.",
    },
    {
      id: 3,
      name: "Arjun",
      rating: 5,
      comment:
        "Perfect fit and lightweight. Highly recommended.",
    },
  ];

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Customer Reviews</h2>

      {reviews.map((review) => (
        <Card
          key={review.id}
          title={review.name}
          footer={
            <Badge
              text={`${review.rating}`}
              color="green"
            />
          }
        >
          <p>{review.comment}</p>
        </Card>
      ))}
    </div>
  );
}

export default ReviewSection;