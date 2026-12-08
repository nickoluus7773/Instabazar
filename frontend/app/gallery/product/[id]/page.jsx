"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useFavorites } from "@/context/FavoritesContext";
import Link from "next/link";
import { X, ZoomIn } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/home/Footer";
import API_BASE_URL from "@/lib/api";
import { getImageUrl } from "@/lib/imageHelper";

// Helper function to safely extract string name from category (string or object)
function getCategoryName(category) {
  if (!category) return "Handmade";
  if (typeof category === "string") return category.trim();
  if (typeof category === "object") {
    return (category.categoryName || category.name || "Handmade").trim();
  }
  return String(category).trim();
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  const { isFavorite, toggleFavorite: toggleContextFavorite } = useFavorites();
  

  const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);

  const favorite = product ? isFavorite(product.id) : false;
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };
    if (previewOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [previewOpen]);

  useEffect(() => {
    fetchLiveProduct();
  }, [params?.id]);

  useEffect(() => {
    if (product) {
      const favorites = JSON.parse(
        localStorage.getItem("galleryFavorites") || "[]"
      );
      // synced via FavoritesContext
    }
  }, [product]);

  async function fetchLiveProduct() {
    const urlsToTry = [
      `/api/products/${params?.id}/`,
      `${API_BASE_URL}/api/products/${params?.id}/`,
      `http://127.0.0.1:8000/api/products/${params?.id}/`,
    ];

    for (const url of urlsToTry) {
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setProduct(data); if (data?.id) fetch(`${API_BASE_URL}/api/products/${data.id}/track-view/`, { method: "POST" }).catch(() => {});
          setLoading(false);
          return;
        }
      } catch {
        // Try next candidate URL
      }
    }

    setLoading(false);
  }

  async function toggleFavorite() {
    if (!product) return;
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }
    await toggleContextFavorite(product);
  }

  function _unusedLegacyToggle() {
    if (!product) return;
    let favorites = JSON.parse(
      localStorage.getItem("galleryFavorites") || "[]"
    );

    if (favorites.includes(product.id)) {
      favorites = favorites.filter((id) => id !== product.id);
      // legacy noop
    } else {
      favorites.push(product.id);
      // legacy noop
    }

    localStorage.setItem("galleryFavorites", JSON.stringify(favorites));
  }

  /* Loading State */
  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col justify-between">
        <Navbar />
        <div className="flex flex-col justify-center items-center gap-4 py-24">
          <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 font-medium">Loading product details...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col justify-between">
        <Navbar />
        <div className="flex flex-col justify-center items-center gap-4 px-6 text-center py-24">
          <p className="text-red-600 font-bold text-xl">Product #{params?.id} not found</p>
          <Link
            href="/gallery"
            className="px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            ← Back to Gallery
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const title = product.productTitle || product.title || "Product";
  const categoryName = getCategoryName(product.category);
  const currentPrice = parseFloat(product.productPrice);
  const originalPrice = product.productOriginalPrice
  ? parseFloat(product.productOriginalPrice)
  : null;
  const savings =
  originalPrice && originalPrice > currentPrice
    ? originalPrice - currentPrice
    : 0;

  // Normalize image list or provide clean fallbacks
  const productImages = [
    product.productImage || product.image,
    ...(Array.isArray(product.productImages) ? product.productImages : []),
    ...(Array.isArray(product.images) ? product.images : []),
  ].filter((img, idx, arr) => typeof img === "string" && img.trim() && arr.indexOf(img) === idx);

  const displayImages = productImages;

  const mainImageUrl = displayImages[activeImageIndex] || displayImages[0];

  const vendorName =
    typeof product.vendor === "object"
      ? product.vendor?.business_name || product.vendor?.name || "TheKnotCo"
      : product.vendor || "TheKnotCo";

  const instagramHandle =
    product.instagram_handle ||
    (typeof product.vendor === "object" && product.vendor?.instagram_handle) ||
    vendorName.toLowerCase().replace(/\s+/g, "");

  const vendorFollowers = product.followers ?? 0;
  const vendorVerified =
    product.vendor_verified ??
    (typeof product.vendor === "object" && product.vendor?.verification_status === "verified");
  const vendorSlug =
    product.vendor_slug ||
    (typeof product.vendor === "object" && product.vendor?.store_slug) ||
    "";

  const tags = [
    categoryName.toLowerCase(),
    "home",
    "handmade",
  ].filter((t, i, arr) => arr.indexOf(t) === i);

  return (
    <div className="min-h-screen bg-[#FBF9F4] text-slate-800 flex flex-col justify-between font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full flex-1">
        {/* Breadcrumb Header */}
        <nav className="text-xs sm:text-sm text-slate-500 mb-6 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-purple-600 transition">Home</Link>
          <span>/</span>
          <Link href="/gallery" className="hover:text-purple-600 transition">{categoryName}</Link>
          <span>/</span>
          <span className="text-slate-800 font-medium truncate max-w-xs sm:max-w-md">{title}</span>
        </nav>

        {/* Product Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Image Preview + Thumbnails */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* Main Image Box with soft curved corners */}
            <div
              onClick={() => setPreviewOpen(true)}
              className="w-full aspect-square max-w-[500px] bg-[#F4EFE6]/60 rounded-3xl p-6 sm:p-8 flex items-center justify-center border border-stone-200/70 shadow-sm relative overflow-hidden cursor-zoom-in group transition hover:shadow-md"
              title="Click to preview full image"
            >
              <img
                src={getImageUrl(mainImageUrl)}
                alt={title}
                className="w-full h-full object-contain mix-blend-multiply drop-shadow-md transition-all duration-300 group-hover:scale-105"
              />
              <div className="absolute bottom-4 right-4 bg-slate-900/75 hover:bg-slate-950 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition shadow-md pointer-events-none">
                <ZoomIn size={14} />
                <span>Preview</span>
              </div>
            </div>

            {/* Thumbnails Row */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 mt-6 flex-wrap">
              {displayImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#F4EFE6]/70 border-2 flex items-center justify-center p-2 cursor-pointer transition-all ${
                    activeImageIndex === idx
                      ? "border-orange-500 shadow-md ring-2 ring-orange-200"
                      : "border-stone-200 hover:border-stone-300 opacity-80 hover:opacity-100"
                  }`}
                >
                  <img
  src={getImageUrl(img)}
  alt={`Thumbnail ${idx + 1}`}
  className="w-full h-full object-contain mix-blend-multiply"
/>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Details & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold text-orange-500 uppercase tracking-wider block mb-1">
                Best Seller
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
                {title}
              </h1>

              {/* Rating & Stock */}
              <div className="flex items-center gap-3 mt-2.5 text-xs sm:text-sm">
                <div className="flex items-center text-amber-500 font-bold">
                  <span></span>
                  <span className="text-slate-600 ml-1.5 font-semibold"></span>
                </div>
                <span className="text-emerald-700 font-bold bg-emerald-100/70 px-2.5 py-0.5 rounded-full text-xs flex items-center gap-1">
                  
                </span>
              </div>
            </div>

            {/* Price section */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-black text-orange-500">
                ₹{currentPrice.toFixed(0)}
              </span>
              {originalPrice > currentPrice && (
                <span className="text-lg sm:text-xl text-slate-400 line-through font-semibold">
                  ₹{originalPrice.toFixed(0)}
                </span>
              )}
              {savings > 0 && (
                <span className="text-xs sm:text-sm font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  Save ₹{savings.toFixed(0)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {product.productDescription}
            </p>

            {/* Tags */}
            <div className="flex items-center gap-2 flex-wrap">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-stone-100/80 hover:bg-stone-200 text-slate-600 text-xs font-semibold rounded-full border border-stone-200/80 transition"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Quantity Stepper 
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs sm:text-sm font-semibold text-slate-700">Quantity</span>
              <div className="inline-flex items-center border border-stone-300 rounded-xl bg-white overflow-hidden shadow-xs">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-slate-600 hover:bg-stone-100 transition font-bold text-sm"
                >
                  -
                </button>
                <span className="px-4 py-1.5 text-xs sm:text-sm font-bold text-slate-800">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-1.5 text-slate-600 hover:bg-stone-100 transition font-bold text-sm"
                >
                  +
                </button>
              </div>
            </div>*/}

            {/* CTA Buttons: Instagram DM + Save */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={
                  product.instagram_post_url && product.instagram_post_url.trim()
                    ? product.instagram_post_url.trim()
                    : "https://www.instagram.com/instabazaar.official/"
                }
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => fetch(`${API_BASE_URL}/api/products/${product.id}/track-dm-click/`, { method: "POST", keepalive: true }).catch(() => {})}
                className="flex-1 sm:flex-initial sm:px-8 py-3.5 bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold rounded-2xl text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>🛍️</span>
                <span>Order via Instagram DM</span>
              </a>

              <button
                type="button"
                onClick={toggleFavorite}
                className="px-5 py-3.5 rounded-2xl border border-stone-300 bg-white hover:bg-stone-50 font-bold text-sm text-slate-700 shadow-xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <span>{favorite ? "❤️" : "🤍"}</span>
                <span>{favorite ? "Saved" : "Save"}</span>
              </button>
            </div>

            {/* Vendor Mini Profile Card */}
            <div className="p-4 rounded-2xl border border-stone-200/80 bg-white shadow-xs flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white font-black text-lg flex items-center justify-center shadow-xs">
                  {vendorName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-900 text-sm">{vendorName}</span>
                    <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded-md border border-emerald-200">
                      ✓ Verified
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {vendorFollowers} followers • {categoryName}
                  </p>
                  <p className="text-[11px] text-purple-600 font-medium">@{instagramHandle}</p>
                </div>
              </div>
              <span className="text-stone-400 text-lg">›</span>
            </div>

            {/* Specs Table */}
            <div className="border-t border-stone-200/80 pt-4 text-xs sm:text-sm space-y-2.5">
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Category</span>
                <span className="font-semibold text-slate-800">{categoryName}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Vendor</span>
                <span className="font-semibold text-slate-800">{vendorName}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Purchase via</span>
                <span className="font-semibold text-slate-800">Instagram DM</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Returns</span>
                <span className="font-semibold text-slate-800">Contact vendor</span>
              </div>
            </div>

            {/* Safety Tips Banner */}
            <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-900 leading-relaxed flex items-start gap-2">
              <span className="text-amber-600 font-bold">⚠️</span>
              <p>
                InstaBazaar is a discovery platform. Purchases are made directly on Instagram.{" "}
              
              </p>
            </div>
          </div>
        </div>

        {/* "More from [Vendor]" section */}
        <section className="mt-16 pt-8 border-t border-stone-200/80">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            More from {vendorName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            No other products from this vendor yet.
          </p>
        </section>
      </main>

      {/* Fullscreen Image Preview Lightbox Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setPreviewOpen(false)}
        >
          <button
            type="button"
            onClick={() => setPreviewOpen(false)}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition cursor-pointer z-10"
            aria-label="Close image preview"
          >
            <X size={26} />
          </button>
          <div
            className="relative max-w-4xl max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={getImageUrl(mainImageUrl)}
              alt={title}
              className="max-h-[82vh] max-w-full object-contain rounded-2xl shadow-2xl bg-white/5"
            />
            <div className="mt-3 text-center">
              <p className="text-sm sm:text-base font-bold text-white tracking-wide">{title}</p>
              <p className="text-xs text-slate-400 mt-0.5">Click anywhere outside or press ESC to close</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
