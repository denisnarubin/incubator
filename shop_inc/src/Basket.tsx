import { useEffect, useState } from "react";
import axios from "axios";
import type { ProductType } from "./BestSellers.tsx";

type BasketProps = {
  cartIds: number[];
};

export const Basket = ({ cartIds }: BasketProps) => {
  const [products, setProducts] = useState<ProductType[]>([]);

  useEffect(() => {
    axios.get("https://masterclass.kimitsu.it-incubator.io/api/products")
      .then(res => {
        setProducts(res.data);
      });
  }, []);

  const cartProducts = products.filter(product => cartIds.includes(product.id));

  if (cartProducts.length === 0) {
    return <h2>Корзина пуста 😢</h2>;
  }

  return (
    <div className="basket">
      <h2>Корзина</h2>
      {cartProducts.map(product => (
        <div key={product.id} className="basketItem">
          <img src={product.image} alt={product.title} />
          <div>
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <p>{product.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
