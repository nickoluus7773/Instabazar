"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getImageUrl } from "@/lib/imageHelper";
import API_BASE_URL from "@/lib/api";

function getRandomItems(array, n = 4) {
  if (!array || array.length === 0) return [];

  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

export default function FeaturedProducts() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchLiveProducts() {
    const urlsToTry = [
      `${API_BASE_URL}/api/products/`,
      "/api/products/",
      "http://127.0.0.1:8000/api/products/",
      "http://localhost:8000/api/products/",
    ];

    if (typeof window !== "undefined") {
      const hostUrl = `http://${window.location.hostname}:8000/api/products/`;

      if (!urlsToTry.includes(hostUrl)) {
        urlsToTry.push(hostUrl);
      }
    }

    for (const url of urlsToTry) {
      try {
        const res = await fetch(url, { cache: "no-store" });

        if (res.ok) {
          const data = await res.json();

          if (Array.isArray(data) && data.length > 0) {
            setFeatured(getRandomItems(data, 4));
            setLoading(false);
            return;
          }
        }
      } catch {
        // Try the next API URL.
      }
    }

    setFeatured([]);
    setLoading(false);
  }

  useEffect(() => {
    fetchLiveProducts();
  }, []);

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-5 mb-12">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#B68A35]">
              Handpicked for you
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-[#081225] mt-3">
              Discover something special.
            </h2>

            <p className="text-[#87909D] mt-3">
              Explore products from independent stores and creators.
            </p>
          </div>

          <Link
            href="/gallery"
            className="font-semibold text-[#081225] hover:text-[#B68A35] transition"
          >
            Explore all products <span className="ml-2">→</span>
          </Link>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="aspect-[4/5] bg-[#F1F0ED] rounded-2xl" />
                <div className="h-4 bg-[#F1F0ED] rounded mt-4 w-3/4" />
                <div className="h-4 bg-[#F1F0ED] rounded mt-3 w-1/3" />
              </div>
            ))}
          </div>
        ) : featured.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {featured.map((product) => {
              const image = product.productImage || product.image;
              const imageSrc = getImageUrl(image);
              const title = product.productTitle || product.title;
              const price = product.productPrice ?? product.price;

              const categoryName =
                typeof product.category === "object"
                  ? product.category?.categoryName || "Collection"
                  : product.category || "Collection";

              return (
                <Link
                  key={product.id}
                  href={`/gallery/product/${product.id}`}
                  className="group"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#F5F1E8]">
                    <img
                      src={imageSrc}
                      alt={title || "Product"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    <span className="absolute top-4 left-4 bg-white/95 text-[#081225] text-xs font-semibold px-3 py-2 rounded-full">
                      {categoryName}
                    </span>

                    <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white text-[#081225] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                      ↗
                    </div>
                  </div>

                  <div className="pt-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-semibold text-[#081225] text-base line-clamp-1 group-hover:text-[#B68A35] transition">
                        {title}
                      </h3>

                      <p className="font-bold text-[#081225] whitespace-nowrap">
                        ₹{price}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <p className="text-sm text-[#87909D]">
                        {product.productCondition || "Discover this product"}
                      </p>

                      <span className="text-xs font-semibold text-[#B68A35]">
                        View product →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#F5F1E8] py-16 text-center">
            <p className="text-[#081225] font-semibold text-lg">
              New discoveries are on the way.
            </p>
            <p className="text-[#87909D] mt-2">
              Visit the gallery to explore available products.
            </p>
            <Link
              href="/gallery"
              className="inline-block mt-5 font-semibold text-[#B68A35]"
            >
              Browse Gallery →
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}