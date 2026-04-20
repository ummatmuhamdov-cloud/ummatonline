
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeLayout from "./components/HomeLayout";
import Products from "./components/Products";
import ProductsId from "./components/ProductsId";
import Nav from "./components/Nav";

const App = () => {
  return (
    <>
      <Nav />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeLayout />}>
            <Route index element={<Products />} />
            <Route path="product/:id" element={<ProductsId />} />{" "}
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
