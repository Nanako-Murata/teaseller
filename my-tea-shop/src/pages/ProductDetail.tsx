import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../api/products";
import { useCartStore } from "../store/cartStore";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const addToCart = useCartStore((s) => s.add);

  useEffect(() => {
    getProduct(id!).then(setProduct);
  }, [id]);

  if (!product) return <div>読み込み中...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>価格: {product.price}円</p>

      <button onClick={() => addToCart(product)}>カートに追加</button>
    </div>
  );
}
