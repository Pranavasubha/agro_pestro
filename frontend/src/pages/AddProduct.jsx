import { useState } from "react";
import Sidebar from "../components/Sidebar";

function AddProduct() {

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    const farmer_id = localStorage.getItem("userId");

    try {

      const res = await fetch(
        "http://localhost:8000/add-product",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            farmer_id,
            name,
            category,
            price,
            stock,
            image,
            description,
          }),
        }
      );

      const data = await res.json();

      alert(data.message);

      setName("");
      setCategory("");
      setPrice("");
      setStock("");
      setImage("");
      setDescription("");

    } catch (err) {

      console.log(err);
      alert("Failed to add product");

    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 min-h-screen bg-[#f4f7f2] p-6 overflow-auto">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-sm">

        <h1 className="text-4xl font-bold text-green-900 mb-8">
          Add Product 🌾
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* PRODUCT NAME */}
          <div>

            <label className="block mb-2 font-semibold">
              Product Name
            </label>

            <input
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="w-full border border-gray-300 rounded-2xl p-4 outline-none"
            />

          </div>

          {/* CATEGORY */}
          <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  className="w-full border border-gray-300 rounded-2xl p-4 outline-none"
>
  <option value="">Select category</option>
  <option value="Vegetables">Vegetables</option>
  <option value="Fruits">Fruits</option>
  <option value="Rice & Grains">Rice & Grains</option>
  <option value="Organic Greens">Organic Greens</option>
</select>

          {/* PRICE */}
          <div>

            <label className="block mb-2 font-semibold">
              Price
            </label>

            <input
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e) =>
                setPrice(e.target.value)
              }
              className="w-full border border-gray-300 rounded-2xl p-4 outline-none"
            />

          </div>

          {/* STOCK */}
          <div>

            <label className="block mb-2 font-semibold">
              Stock Quantity
            </label>

            <input
              type="number"
              placeholder="Enter stock quantity"
              value={stock}
              onChange={(e) =>
                setStock(e.target.value)
              }
              className="w-full border border-gray-300 rounded-2xl p-4 outline-none"
            />

          </div>

          {/* IMAGE */}
          {/* IMAGE UPLOAD */}
<div>
  <label className="block mb-2 font-semibold">Product Image</label>
  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }}
    className="w-full border border-gray-300 rounded-2xl p-4 outline-none"
  />
  {image && (
    <img src={image} alt="Preview" className="mt-3 h-40 rounded-2xl object-cover" />
  )}
</div>

          {/* DESCRIPTION */}
          <div>

            <label className="block mb-2 font-semibold">
              Description
            </label>

            <textarea
              rows="4"
              placeholder="Enter description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              className="w-full border border-gray-300 rounded-2xl p-4 outline-none"
            />

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-2xl text-lg font-semibold"
          >
            Add Product
          </button>

        </form>
      </div>
    </div>
    </div>
  );
}

export default AddProduct;