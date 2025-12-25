import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchAdminProducts } from "../../redux/slices/adminProductSlice";
import ProductForm from "./ProductForm";

const EditProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.adminProducts);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Fetch all admin products if not already loaded
    if (!products || products.length === 0) {
      dispatch(fetchAdminProducts());
    } else {
      const existingProduct = products.find((p) => p._id === id);
      setProduct(existingProduct);
    }
  }, [dispatch, id, products]);

  // Wait for product to load
  if (!product) return <p className="text-center mt-10">Loading product...</p>;

  return (
    <div className="max-w-6xl mx-auto mt-6">
      <ProductForm product={product} />
    </div>
  );
};

export default EditProductPage;
