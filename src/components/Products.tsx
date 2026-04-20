import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sort from "./Sort";
import Paginate from "../components/Pagination";

type Product = {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  stock: number;
  rating: number;
  discountPercentage: number;
};

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [value, setValue] = useState<string>("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<string>("");

  const limit = 12;
  
  useEffect(() => {
    const malumot = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products?limit=194`);
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        console.log(err);
      }
    };
    malumot();
  }, []);

  // const filteredProducts = products.filter((product) =>
  //   product.title.toLowerCase().includes(value.toLowerCase())
  // );

  const hammasiyaxshi = products.filter((tumsohniuqala) =>
    tumsohniuqala.title.toLocaleLowerCase().includes(value.toLowerCase()),
  );

  const sortedProducts = [...hammasiyaxshi].sort((a, b) => {
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return 0;
  });

  const start = (page - 1) * limit;
  const end = start + limit;
  const currentProducts = sortedProducts.slice(start, end);
  const totalPages = Math.ceil(sortedProducts.length / limit);

  return (
    <div className="main">
      <div className="container">
        <div className="main_search">
          <form>
            <input
              className="main_input"
              type="text"
              placeholder="Search.."
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setPage(1);
              }}
            />
          </form>

          <Sort setSortBy={setSortBy} />
        </div>

        <div className="main_box">
          {currentProducts.map((item) => (
            <Link
              to={`/product/${item.id}`}
              className="main_item"
              key={item.id}
            >
              <img src={item.thumbnail} alt="" />
              <h3 className="main_item_title">{item.title}</h3>
              <p className="main_item_stock">Stock: {item.stock}</p>
              <p className="main_item_price">Price: ${item.price}</p>
              <p className="main_item_rating">Rating: {item.rating}</p>
            </Link>
          ))}
        </div>

        <Paginate page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
};

export default Products;
