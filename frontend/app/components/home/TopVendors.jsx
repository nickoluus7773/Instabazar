"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPublicVendors } from "@/lib/vendorApi";
import { getLocalVendorImage } from "@/app/data/vendorImages";

function pickTopVendors(list, count = 4) {
  const sorted = [...list].sort(
    (a, b) =>
      Number(b.follower_count || 0) - Number(a.follower_count || 0) ||
      Number(b.product_count || 0) - Number(a.product_count || 0)
  );
  if (sorted.length <= count) return sorted;

  // Include any tied vendors at the cutoff follower count and shuffle within the top pool
  const cutoffFollowers = Number(sorted[count - 1]?.follower_count || 0);
  const topPool = sorted.filter((v) => Number(v.follower_count || 0) >= cutoffFollowers);

  if (topPool.length <= count) return sorted.slice(0, count);

  const shuffled = [...topPool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export default function TopVendors() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getPublicVendors()
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data) ? data : [];
        setVendors(pickTopVendors(list, 4));
      })
      .catch(() => {
        if (!cancelled) setVendors([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="bg-[#F5F1E8] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-5 mb-12">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#B68A35]">
              Meet the creators
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-[#081225] mt-3">
              The people behind the products.
            </h2>

            <p className="text-[#87909D] mt-3 max-w-xl">
              Discover independent sellers, explore their collections and
              connect with the creators you love.
            </p>
          </div>

          <Link
            href="/vendors"
            className="font-semibold text-[#081225] hover:text-[#B68A35] transition"
          >
            Explore vendors →
          </Link>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl border border-[#ECE5D9] bg-white p-7"
              />
            ))}
          </div>
        ) : vendors.length === 0 ? (
          <p className="text-center text-sm text-[#87909D]">No verified vendors yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vendors.map((vendor) => {
              const name = vendor.business_name || "Store";
              const handle = (vendor.instagram_handle || vendor.store_slug || "").replace(/^@/, "");
              const imgSrc = getLocalVendorImage(vendor) || vendor.logo_url;
              const isVerified = vendor.verification_status === "verified";

              return (
                <Link
                  key={vendor.id}
                  href={`/vendors/${vendor.store_slug}`}
                  className="bg-white rounded-2xl p-7 border border-[#ECE5D9] hover:-translate-y-2 hover:shadow-xl hover:shadow-[#081225]/5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <div className="w-16 h-16 rounded-2xl bg-[#081225] text-[#E6BD70] overflow-hidden flex items-center justify-center text-2xl font-bold shrink-0">
                        {imgSrc ? (
                          <img src={imgSrc} alt={name} className="w-full h-full object-cover" />
                        ) : (
                          name.charAt(0).toUpperCase()
                        )}
                      </div>

                      {isVerified && (
                        <span className="text-xs font-semibold bg-[#F5F1E8] text-[#9A752E] px-3 py-1.5 rounded-full">
                          Verified
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-[#081225] mt-6 line-clamp-1">
                      {name}
                    </h3>

                    {handle && (
                      <p className="text-sm text-[#87909D] mt-1 truncate">
                        @{handle}
                      </p>
                    )}

                    <p className="text-sm text-[#B68A35] font-medium mt-4">
                      {vendor.follower_count ?? 0} {Number(vendor.follower_count || 0) === 1 ? "Follower" : "Followers"}
                    </p>
                  </div>

                  <div className="border-t border-[#EEEAE2] mt-5 pt-4 flex justify-between items-center">
                    <span className="text-sm text-[#87909D]">
                      {vendor.product_count ?? 0} Products
                    </span>

                    <span className="text-[#081225] font-semibold text-sm">
                      Creator <span className="ml-1">↗</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
