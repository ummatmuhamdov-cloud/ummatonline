import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
  category: string;
};
const ProductsId = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const back = useNavigate();

  useEffect(() => {
    const fetchProductsId = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProductsId();
  }, [id]);

  if (!product) return <Loading />;

  return (
    <div className="container">
      <div className="productivity">
        <div className="productid">
          <img src={product.thumbnail} alt={product.title} />
          <div className="productid_box">
            <h1 className="productid_box_title">{product.title}</h1>
            <p className="productid_box_description">
              {" "}
              <span>Description</span>
              {product.description}
            </p>
            <p>
              {" "}
              Category <span>{product.category}</span>
            </p>
            <p>
              Price: <span>${product.price}</span>
            </p>
            <p>
              Rating⭐ <span> {product.rating}</span>
            </p>
            <p>
              Stock <span>{product.stock}</span>
            </p>
            <button className="btn" onClick={() => back(-1)}>
              Back to main{" "}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsId;
