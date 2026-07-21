import { useEffect, useState } from "react";
import { getProducts } from "../api/products";

type Product = {
  id: number;
  name: string;
  price: number;
  description?: string;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then((data) => {
      if (Array.isArray(data)) setProducts(data);
      else if (Array.isArray(data.products)) setProducts(data.products);
    });
  }, []);

  return (
    <div className="home-container">
      <section className="hero">
        <h2 className="hero-title">Tea Seller</h2>
        <p className="hero-subtitle">こだわりの茶葉をあなたへ</p>
      </section>

      <section className="product-section">
        <h3 className="section-title">商品一覧</h3>

        <div className="product-grid">
          {products.map((p) => (
            <div key={p.id} className="product-card">
              <h4 className="product-name">{p.name}</h4>
              <p className="product-price">{p.price}円</p>
              {p.description && (
                <p className="product-desc">{p.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
