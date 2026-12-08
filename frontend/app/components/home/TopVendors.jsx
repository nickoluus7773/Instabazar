"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPublicVendors } from "@/lib/vendorApi";
import { getLocalVendorImage } from "@/app/data/vendorImages";

export default function TopVendors() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getPublicVendors()
      .then((data) => {
        if (cancelled) return;
        const sorted = [...(Array.isArray(data) ? data : [])].sort(
          (a, b) =>
            Number(b.follower_count || 0) - Number(a.follower_count || 0) ||
            Number(b.product_count || 0) - Number(a.product_count || 0)
        );
        setVendors(sorted.slice(0, 4));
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
    <section className="bg-[#081225] max-w-8xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h2 className="text-[#F5AE30] text-3xl font-bold">Top Vendors</h2>
        <p className="text-gray-400 mt-2">Trusted sellers from our community</p>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-52 animate-pulse rounded-3xl bg-white/10" />
          ))}
        </div>
      ) : vendors.length === 0 ? (
        <p className="text-center text-gray-400 text-sm">No verified vendors yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vendors.map((vendor) => {
            const name = vendor.business_name || "Store";
            const handle = (vendor.instagram_handle || vendor.store_slug || "").replace(/^@/, "");
            const imgSrc = getLocalVendorImage(vendor) || vendor.logo_url;

            return (
              <Link
                key={vendor.id}
                href={`/vendors/${vendor.store_slug}`}
                className="bg-white rounded-3xl p-6 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition block"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 overflow-hidden flex items-center justify-center text-2xl font-bold text-purple-600">
                  {imgSrc ? (
                    <img src={imgSrc} alt={name} className="w-full h-full object-cover" />
                  ) : (
                    name.charAt(0).toUpperCase()
                  )}
                </div>

                <h3 className="mt-4 font-bold text-lg text-slate-900 line-clamp-1">{name}</h3>

                {handle && <p className="text-gray-500 text-sm">@{handle}</p>}

                <p className="mt-2 text-sm text-gray-600">
                  {vendor.product_count ?? 0} Products • {vendor.follower_count ?? 0} Followers
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
