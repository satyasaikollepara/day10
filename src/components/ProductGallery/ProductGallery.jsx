import { useState } from "react";
import styles from "./ProductGallery.module.css";

function ProductGallery() {
  const images = [
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
  "https://images.unsplash.com/photo-1549298916-b41d501d3772",
  "https://images.unsplash.com/photo-1608231387042-66d1773070a5",
];

  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className={styles.gallery}>
      <img
        src={selectedImage}
        alt="Product"
        className={styles.mainImage}
      />

      <div className={styles.thumbnailContainer}>
        {images.map((image) => (
          <img
            key={image}
            src={image}
            alt="Thumbnail"
            className={styles.thumbnail}
            onClick={() => setSelectedImage(image)}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductGallery;