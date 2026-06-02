import UserDashboard from "./pages/UserDashboard";
import ProductDashboard from "./pages/ProductDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProductPage from "./pages/ProductPage";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Assignment 1</h1>

      <UserDashboard />
      <ProductDashboard />
      <AdminDashboard />

      <hr />

      <h1>Assignment 2</h1>

      <ProductPage />
    </div>
  );
}

export default App;