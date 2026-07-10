// app/products/edit/[id]/EditProductForm.tsx
"use client";
import { iProduct } from "@/app/lib/models/Product";
import { Loader2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import Image from "next/image";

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
  const [imagePreview, setImagePreview] = React.useState(
    currentProduct?.image || "",
  );
  const [imageFile, setImageFile] = React.useState<string | null>(null);
  const [isImageDeleted, setIsImageDeleted] = React.useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setImageFile(reader.result as string); // base64 string to send to backend
        setIsImageDeleted(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImagePreview("");
    setImageFile(null);
    setIsImageDeleted(true);
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // Attach image data
    if (imageFile) {
      data.image = imageFile;
    } else if (isImageDeleted) {
      data.image = "";
    } else {
      data.image = currentProduct?.image || "";
    }

    const isEditing = !!currentProduct?._id;
    const url = isEditing
      ? `/api/products?id=${currentProduct._id}`
      : "/api/products";
    const method = isEditing ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        setCurrentProduct(result.data);
        toast.success(
          isEditing
            ? "Product updated successfully!"
            : "Product created successfully!",
        );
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
        className="w-full max-w-4xl mx-auto md:bg-white p-6 md:p-10 md:border border-zinc-200 h-fit rounded-xl shadow-lg"
      >
        <div className="mb-10 border-b border-black pb-4">
          <h2 className="text-3xl text-black">
            {currentProduct?._id ? "EDIT PRODUCT" : "CREATE PRODUCT"}
          </h2>
          {currentProduct?.productCode && (
            <p className="text-sm text-zinc-600 mt-1 uppercase">
              Inventory Management / {currentProduct.productCode}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6">
          {/* Title Section */}
          <div className="md:col-span-6">
            <label className={labelStyle}>Product Title</label>
            <input
              name="title"
              defaultValue={currentProduct.title}
              className={inputStyle}
              required
            />
          </div>

          <div className="md:col-span-3">
            <label className={labelStyle}>Product Code</label>
            <input
              name="productCode"
              defaultValue={currentProduct.productCode}
              className={inputStyle}
              required
            />
          </div>

          <div className="md:col-span-3">
            <label className={labelStyle}>Serial Number</label>
            <input
              name="serialNumber"
              value={
                currentProduct?._id
                  ? currentProduct.serialNumber || ""
                  : "Auto-generated"
              }
              readOnly
              className={`${inputStyle} bg-zinc-100 text-zinc-500 cursor-not-allowed`}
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

          {/* Image Upload Section */}
          <div className="md:col-span-12">
            <label className={labelStyle}>Product Image</label>
            <div className="w-full md:w-1/2 h-48 bg-zinc-50 border-2 border-dashed border-zinc-300 rounded-lg flex items-center justify-center overflow-hidden relative hover:bg-zinc-100 transition-colors">
              {imagePreview ? (
                <>
                  <Image
                    src={imagePreview}
                    alt="Preview"
                    fill
                    unoptimized
                    className="object-contain"
                  />
                  <button
                    type="button"
                    onClick={handleDeleteImage}
                    className="absolute top-2 right-2 bg-white text-red-500 p-2 rounded-full shadow-md hover:bg-red-50 transition-colors z-10"
                    title="Delete image"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <span className="text-zinc-400 text-sm font-medium">
                  Click to upload image
                </span>
              )}
              {!imagePreview && (
                <input
                  type="file"
                  accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleImageChange}
                />
              )}
            </div>
          </div>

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
            disabled={loading}
            className="bg-black text-white rounded-lg px-10 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-zinc-800 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentProduct?._id ? "Update Records" : "Create Product"}
          </button>
        </div>
      </form>
    </div>
  );
}
