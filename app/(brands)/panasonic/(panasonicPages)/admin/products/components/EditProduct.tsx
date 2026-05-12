// app/products/edit/[id]/EditProductForm.tsx
"use client";
import { iProduct } from "@/app/lib/models/Product";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

export default function EditProductForm({
  setShowEditProduct,
  currentProduct,
  setCurrentProduct,
}: {
  setShowEditProduct: React.Dispatch<React.SetStateAction<boolean>>;
  currentProduct: iProduct;
  setCurrentProduct: React.Dispatch<React.SetStateAction<iProduct>>;
}) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`/api/products?id=${currentProduct._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const data = await response.json();
        setCurrentProduct(data.data);
        toast.success("Product updated successfully!");
        setShowEditProduct(false);
        router.refresh();
      } else {
        const err = await response.json();
        alert(`Error: ${err.error}`);
      }
    } catch (error) {
      alert("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  // Consistent styling for inputs
  const labelStyle = "block text-[12px] uppercase text-black mb-1 font-bold";
  const inputStyle =
    "w-full bg-white border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:border-black placeholder:text-zinc-300";
  if (loading)
    return (
      <div className="fixed top-0 left-0 w-screen flex justify-center items-center overflow-y-auto h-screen bg-white z-20">
        <Loader2 className="animate-spin" />
      </div>
    );
  return (
    <div className="fixed top-0 left-0 w-screen overflow-y-auto h-screen bg-white pt-28 py-10  flex min-h-dvh z-20">
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="max-w-4xl mx-auto md:bg-white p-6 md:p-10 md:border border-zinc-200 h-fit rounded-xl shadow-lg"
      >
        <div className="mb-10 border-b border-black pb-4">
          <h2 className="text-3xl text-black">EDIT PRODUCT</h2>
          <p className="text-sm text-zinc-600 mt-1 uppercase">
            Inventory Management / {currentProduct.productCode}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6">
          {/* Title Section */}
          <div className="md:col-span-8">
            <label className={labelStyle}>Product Title</label>
            <input
              name="title"
              defaultValue={currentProduct.title}
              className={inputStyle}
              required
            />
          </div>

          <div className="md:col-span-4">
            <label className={labelStyle}>Product Code</label>
            <input
              name="productCode"
              defaultValue={currentProduct.productCode}
              className={inputStyle}
              required
            />
          </div>

          <div className="md:col-span-6">
            <label className={labelStyle}>Category</label>
            <input
              name="category"
              defaultValue={currentProduct.category}
              className={inputStyle}
              required
            />
          </div>

          <div className="md:col-span-6">
            <label className={labelStyle}>Segment</label>
            <input
              name="segment"
              defaultValue={currentProduct.segment}
              className={inputStyle}
              required
            />
          </div>

          {/* Pricing Section */}
          <div className="md:col-span-6">
            <label className={labelStyle}>Dealer Price ($)</label>
            <input
              name="dealerPrice"
              type="number"
              step="0.01"
              defaultValue={currentProduct.dealerPrice}
              className={inputStyle}
              required
            />
          </div>

          <div className="md:col-span-6">
            <label className={labelStyle}>Promo Price ($)</label>
            <input
              name="promoPrice"
              type="number"
              step="0.01"
              defaultValue={currentProduct.promoPrice}
              className={inputStyle}
            />
          </div>

          {/* Links and Images */}
          <div className="md:col-span-6">
            <label className={labelStyle}>Product Link</label>
            <input
              name="productLink"
              defaultValue={currentProduct.productLink}
              className={inputStyle}
              placeholder="https://..."
            />
          </div>

          {/* <div className="md:col-span-6">
            <label className={labelStyle}>Image URL</label>
            <input
              name="image"
              defaultValue={product.image}
              className={inputStyle}
              placeholder="path/to/image.jpg"
            />
          </div> */}

          {/* Description */}
          <div className="md:col-span-12">
            <label className={labelStyle}>Description</label>
            <textarea
              name="description"
              defaultValue={currentProduct.description}
              className={`${inputStyle} min-h-[120px] resize-none`}
              required
            />
          </div>
        </div>

        <div className="mt-12 mb-28 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowEditProduct(false)}
            className="text-xs uppercase tracking-widest font-bold text-zinc-800 hover:text-black transition-colors"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg-black text-white rounded-lg px-10 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-zinc-800 transition-all active:scale-[0.98]"
          >
            Update Records
          </button>
        </div>
      </form>
    </div>
  );
}
