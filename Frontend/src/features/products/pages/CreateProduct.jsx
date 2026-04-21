import React, { useEffect, useState } from 'react'
import { useProduct } from '../hooks/useProduct.js';


const CreateProduct = () => {

    const {handleCreateProduct}=useProduct();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priceAmount, setPriceAmount] = useState("");
    const [priceCurrency, setPriceCurrency] = useState("INR");
    const [images, setImages] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [isDragActive, setIsDragActive] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
      const previews = images.map((file) => ({
        name: file.name,
        url: URL.createObjectURL(file),
      }));

      setImagePreviews(previews);

      return () => {
        previews.forEach((preview) => URL.revokeObjectURL(preview.url));
      };
    }, [images]);

    function addImages(selectedFiles) {
      if (!selectedFiles.length) return;

        const updatedImages = [...images, ...selectedFiles].slice(0, 7);
        setImages(updatedImages);

        if (images.length + selectedFiles.length > 7) {
            setErrorMessage("You can upload up to 7 images only.");
        } else {
            setErrorMessage("");
        }
      }

      function handleImageSelection(event) {
        const selectedFiles = Array.from(event.target.files || []).filter((file) => file.type.startsWith("image/"));
        addImages(selectedFiles);

        event.target.value = "";
    }

      function handleDragOver(event) {
        event.preventDefault();
        setIsDragActive(true);
      }

      function handleDragLeave(event) {
        event.preventDefault();
        setIsDragActive(false);
      }

      function handleDrop(event) {
        event.preventDefault();
        setIsDragActive(false);

        const droppedFiles = Array.from(event.dataTransfer.files || []).filter((file) => file.type.startsWith("image/"));
        addImages(droppedFiles);
      }

    function removeImage(indexToRemove) {
        setImages((prevImages) => prevImages.filter((_, index) => index !== indexToRemove));
    }

    async function onSubmit(event) {
        event.preventDefault();
        setErrorMessage("");
        setSuccessMessage("");

        if (!title.trim() || !description.trim() || !priceAmount) {
            setErrorMessage("Please fill in all required fields.");
            return;
        }

        if (images.length === 0) {
            setErrorMessage("Please upload at least one image.");
            return;
        }

        if (images.length > 7) {
            setErrorMessage("You can upload up to 7 images only.");
            return;
        }

        const formData = new FormData();
        formData.append("title", title.trim());
        formData.append("description", description.trim());
        formData.append("priceAmount", priceAmount);
        formData.append("priceCurrency", priceCurrency);

        images.forEach((file) => {
            formData.append("images", file);
        });

        try {
            setIsSubmitting(true);
            await handleCreateProduct(formData);
            setSuccessMessage("Product created successfully.");
            setTitle("");
            setDescription("");
            setPriceAmount("");
            setPriceCurrency("INR");
            setImages([]);
        } catch (error) {
            const fallbackMessage = "Something went wrong while creating product.";
            setErrorMessage(error?.response?.data?.message || fallbackMessage);
        } finally {
            setIsSubmitting(false);
        }
    }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-8 space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">Snitch Studio</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Create Product</h1>
          <p className="max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Add product details with clear pricing and strong visuals. Keep it crisp and clean.
          </p>
        </header>

        <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium text-slate-700">Title</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Premium Linen Shirt"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium text-slate-700">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Describe the fit, fabric, and why customers will love it."
                  rows={8}
                  className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="priceAmount" className="text-sm font-medium text-slate-700">Price Amount</label>
                  <input
                    id="priceAmount"
                    name="priceAmount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={priceAmount}
                    onChange={(event) => setPriceAmount(event.target.value)}
                    placeholder="1999"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="priceCurrency" className="text-sm font-medium text-slate-700">Price Currency</label>
                  <select
                    id="priceCurrency"
                    name="priceCurrency"
                    value={priceCurrency}
                    onChange={(event) => setPriceCurrency(event.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
                  >
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8">
              <label htmlFor="images" className="text-sm font-medium text-slate-700">Images (up to 7)</label>
              <div
                role="button"
                tabIndex={0}
                onClick={() => document.getElementById("images")?.click()}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    document.getElementById("images")?.click();
                  }
                }}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-6 text-center text-sm transition ${isDragActive ? "border-slate-900 bg-slate-100 text-slate-900" : "border-slate-300 text-slate-500 hover:border-slate-500 hover:text-slate-700"}`}
              >
                <p className="font-medium">Drag and drop images here</p>
                <p className="mt-1 text-xs">or click to browse files</p>
              </div>
              <input
                id="images"
                name="images"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageSelection}
                className="hidden"
              />

              <p className="text-xs text-slate-500">Selected: {images.length}/7</p>

              {images.length > 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                  {imagePreviews.map((preview, index) => (
                    <div key={`${preview.name}-${index}`} className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                      <img
                        src={preview.url}
                        alt={preview.name}
                        className="h-28 w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute right-2 top-2 rounded-md bg-black/70 px-2 py-1 text-xs font-medium text-white opacity-100 transition md:opacity-0 md:group-hover:opacity-100"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 space-y-4">
            {errorMessage && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</p>
            )}

            {successMessage && (
              <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{successMessage}</p>
            )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Creating..." : "Create Product"}
            </button>
          </div>
          </div>
        </form>
      </div>
    </section>
  )
}

export default CreateProduct;

