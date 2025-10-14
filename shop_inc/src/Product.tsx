import axios from "axios";
import {Reviews} from "./Reviews.tsx"
import { useEffect, useState } from "react";
import {useParams} from "react-router"
import type { ProductType } from "./BestSellers.tsx";
import { Link } from "react-router";
import rating from "./assets/img/rating.svg";
import cartWhite from "./assets/img/cartWhite.svg";
import arrowBack from "./assets/img/arrowBack.svg";
import cart from "./assets/img/cart.svg";

export const Product = () => {
  const [product, setProduct] = useState<ProductType | null>(null);

  const [isProductInCart, setIsProductIncart] = useState<boolean>(false);


  const {id} = useParams();


  useEffect(() => {
    axios
      .get(`https://masterclass.kimitsu.it-incubator.io/api/products/${id}`)
      .then((res) => {
        const product = res.data;
        setProduct(product);
      });
  }, []);


  const addProductToCartHandler = () => {
    alert("Товар успешно добавлен в корзину");
    setIsProductIncart(true);
  };


  if(product === null){
    return <h1>Loading...</h1>
  }

  return (
    <>
      <div className="arrowBack">
        <Link to={"/"}>
          <img src={arrowBack} alt="arrowBack" />
          Back to Best Seller
        </Link>
      </div>

      <div className="product">
        <img src={product.image} alt="" />
        <div className="info">
          <p className="title">{product.title}</p>
          <p className="price">$ {product.price}</p>
          <div className="rating">
            <p>Rating: {product.rating.rate}</p>
            <img src={rating} alt="" />
          </div>
          <div className="category">
            <span>Category:</span>
            <p>{product.category}</p>
          </div>
          <p className="description">{product.description}</p>
          <button onClick={addProductToCartHandler} className={`button ${isProductInCart ? "active" : ""}`}>
            <img src={isProductInCart ? cart : cartWhite} alt="cart icon" />
            {isProductInCart ? "Go to cart" : "Add to cart"}
          </button>
        </div>
      </div>
      <Reviews />
    </>
  );
};

