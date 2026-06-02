import ProductGallery from "../components/ProductGallery/ProductGallery";
import ProductInfo from "../components/ProductInfo/ProductInfo";
import RelatedProducts from "../components/RelatedProducts/RelatedProducts";
import ReviewSection from "../components/ReviewSection/ReviewSection";

import "./ProductPage.css";

function ProductPage() {
  return (
    <div className="page">
      <div className="productSection">
        <ProductGallery />
        <ProductInfo />
      </div>

      <hr />

      <h2>Related Products</h2>
      <RelatedProducts />

      <hr />

      <ReviewSection />
    </div>
  );
}

export default ProductPage;