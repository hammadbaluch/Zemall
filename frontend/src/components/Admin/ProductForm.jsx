import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  createProduct,
  updateProduct,
} from "../../redux/slices/adminProductSlice";

const ProductForm = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Static lists
  const categories = ["Top Wear", "Bottom Wear", "Footwear", "Accessories"];
  const colorsList = [
    "Red",
    "Blue",
    "Green",
    "Yellow",
    "Gray",
    "White",
    "Pink",
    "Beige",
    "Navy",
  ];
  const genders = ["Men", "Women", "Unisex"];
  const brandsList = [
    "Urban Threads",
    "Modern Fit",
    "Street Style",
    "Beach Breeze",
    "Fashionista",
    "ChicStyle",
  ];
  const materialsList = [
    "Cotton",
    "Wool",
    "Denim",
    "Polyster",
    "Silk",
    "Linen",
    "Viscose",
    "Fleece",
  ];
  const collectionsList = ["Business Casual", "Sportswear", "Formal", "Casual"];

  const sizesList = ["XS", "S", "M", "L", "XL", "XXL"];

  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: 0,
    discountPrice: 0,
    countInStock: 0,
    sku: "",
    category: "",
    brand: "",
    sizes: [],
    colors: [],
    collections: "",
    material: "",
    gender: "",
    images: [],
    rating: 0,
    numReviews: 0,
  });

  const [uploading, setUploading] = useState(false);
  const [customBrand, setCustomBrand] = useState("");
  const [customColor, setCustomColor] = useState("");

  useEffect(() => {
    if (product) {
      setProductData({
        ...product,
        sizes: [...product.sizes].sort(
          (a, b) => sizesList.indexOf(a) - sizesList.indexOf(b)
        ),
        colors: product.colors ? [...product.colors] : [],
        images: product.images ? [...product.images] : [],
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData({ ...productData, [name]: value });
  };

  // Multiple sizes
  const handleSizeChange = (size) => {
    setProductData((prev) => {
      const updated = prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size];

      return {
        ...prev,
        sizes: updated.sort(
          (a, b) => sizesList.indexOf(a) - sizesList.indexOf(b)
        ),
      };
    });
  };

  // Multiple colors
  const handleColorChange = (color) => {
    setProductData((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  };

  // Upload image
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);
      const { data } = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/upload`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setProductData((prev) => ({
        ...prev,
        images: [
          ...prev.images,
          { url: data.imageUrl, altText: prev.name || "Product Image" },
        ],
      }));
    } catch (error) {
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  // Delete image
  const deleteImage = (index) => {
    setProductData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const finalBrand = customBrand ? customBrand : productData.brand;

    const payload = {
      ...productData,
      brand: finalBrand,
      colors: customColor
        ? [...productData.colors, customColor]
        : productData.colors,
    };

    if (product?._id) {
      dispatch(updateProduct({ id: product._id, productData: payload }));
    } else {
      dispatch(createProduct(payload));
    }

    navigate("/admin/products");
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-3xl font-bold mb-6">
        {product ? "Edit Product" : "Add Product"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* NAME */}
        <div>
          <label className="font-semibold">Product Name</label>
          <input
            type="text"
            name="name"
            value={productData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="font-semibold">Description</label>
          <textarea
            name="description"
            value={productData.description}
            onChange={handleChange}
            rows={4}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>

        {/* PRICE */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Price</label>
            <input
              type="number"
              name="price"
              value={productData.price}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>

          <div>
            <label className="font-semibold">Discount Price</label>
            <input
              type="number"
              name="discountPrice"
              value={productData.discountPrice}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
            />
          </div>
        </div>

        {/* STOCK & SKU */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Count In Stock</label>
            <input
              type="number"
              name="countInStock"
              value={productData.countInStock}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>

          <div>
            <label className="font-semibold">SKU</label>
            <input
              type="text"
              name="sku"
              value={productData.sku}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
        </div>

        {/* CATEGORY */}
        <div>
          <label className="font-semibold block">Category</label>
          <div className="flex flex-wrap gap-6 mt-1">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={productData.category === cat}
                  onChange={handleChange}
                  required
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* BRAND (radio or custom) */}
        <div>
          <label className="font-semibold block mb-1">Brand</label>

          <div className="flex flex-wrap gap-6">
            {brandsList.map((b) => (
              <label key={b} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="brand"
                  value={b}
                  onChange={() => {
                    setCustomBrand("");
                    setProductData((prev) => ({ ...prev, brand: b }));
                  }}
                />
                {b}
              </label>
            ))}
          </div>
        </div>

        {/* MATERIAL */}
        <div>
          <label className="font-semibold block mb-1">Material</label>
          <div className="flex flex-wrap gap-6">
            {materialsList.map((m) => (
              <label key={m} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="material"
                  value={m}
                  checked={productData.material === m}
                  onChange={handleChange}
                  required
                />
                {m}
              </label>
            ))}
          </div>
        </div>

        {/* COLLECTION */}
        <div>
          <label className="font-semibold block mb-1">Collection</label>
          <div className="flex flex-wrap gap-6">
            {collectionsList.map((c) => (
              <label key={c} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="collections"
                  value={c}
                  checked={productData.collections === c}
                  onChange={handleChange}
                  required
                />
                {c}
              </label>
            ))}
          </div>
        </div>

        {/* GENDER */}
        <div>
          <label className="font-semibold block mb-1">Gender</label>
          <div className="flex flex-wrap gap-6">
            {genders.map((g) => (
              <label key={g} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={productData.gender === g}
                  onChange={handleChange}
                  required
                />
                {g}
              </label>
            ))}
          </div>
        </div>

        {/* SIZES */}
        <div>
          <label className="font-semibold block mb-1">Sizes</label>
          <div className="flex flex-wrap gap-6">
            {sizesList.map((size) => (
              <label key={size} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={productData.sizes.includes(size)}
                  onChange={() => handleSizeChange(size)}
                />
                {size}
              </label>
            ))}
          </div>
        </div>

        {/* COLORS */}
        <div>
          <label className="font-semibold block mb-1">Colors</label>
          <div className="flex flex-wrap gap-6 items-center">
            {colorsList.map((color) => (
              <label key={color} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={productData.colors.includes(color)}
                  onChange={() => handleColorChange(color)}
                />
                {color}
              </label>
            ))}
          </div>
        </div>

        {/* IMAGES */}
        <div>
          <label className="font-semibold block mb-1">Images</label>
          <input type="file" onChange={handleImageUpload} />
          {uploading && <p className="text-sm text-gray-600">Uploading...</p>}

          <div className="flex flex-wrap gap-4 mt-3">
            {productData.images.map((img, index) => (
              <div key={index} className="relative">
                <img
                  src={img.url}
                  alt={img.altText}
                  className="w-28 h-28 object-cover rounded shadow"
                />
                <button
                  type="button"
                  onClick={() => deleteImage(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white px-2 py-1 text-xs rounded"
                >
                  X
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* RATING + REVIEWS */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Rating</label>
            <input
              type="number"
              step="0.1"
              name="rating"
              value={productData.rating}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
            />
          </div>

          <div>
            <label className="font-semibold">Number of Reviews</label>
            <input
              type="number"
              name="numReviews"
              value={productData.numReviews}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
            />
          </div>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full py-2 bg-green-600 text-white rounded-md font-bold hover:bg-green-700"
        >
          {product ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
