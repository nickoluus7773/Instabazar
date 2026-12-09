
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Radio,
  Store,
  LoaderCircle,
  Image as ImageIcon,
} from "lucide-react";

import API_BASE_URL from "@/lib/api";

export default function BroadcastPreview() {
  console.log("BroadcastPreview component mounted");

  const [broadcasts, setBroadcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  

  useEffect(() => {
    console.log("BroadcastPreview useEffect executed");
    let cancelled = false;

    async function fetchBroadcasts() {
      try {
        const token = localStorage.getItem("accessToken");

        if (!token) {
          setError("Login as a customer to view your delivered broadcasts.");
          return;
        }

        const response = await fetch(
          `${API_BASE_URL}/api/broadcasts/feed/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        );

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(
            data.detail || `Request failed (${response.status})`
          );
        }

        if (!cancelled) {
          setBroadcasts(data.results || []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load broadcasts.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchBroadcasts();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="flex items-end justify-between mb-7">
          <div>
            <div className="inline-flex items-center gap-2 text-purple-600 text-xs font-bold uppercase tracking-wider mb-2">
              <Radio size={15} />
              From our creators
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Bazaar Broadcasts
            </h2>

            <p className="text-sm text-slate-500 mt-2">
              Latest updates from the creators on InstaBazaar.
            </p>
          </div>

          <Link
            href="/broadcasts"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-purple-600"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <LoaderCircle className="animate-spin text-purple-600" size={28} />
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
            <p className="font-semibold text-amber-800">{error}</p>
          </div>
        ) : broadcasts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <Radio size={30} className="mx-auto text-slate-400 mb-3" />
            <h3 className="font-bold text-slate-800">
              No broadcasts yet
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Updates from your followed creators will appear here when delivered.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {broadcasts.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-44 object-cover"
                  />
                ) : (
                  <div className="h-28 bg-purple-50 flex items-center justify-center">
                    <ImageIcon size={30} className="text-purple-300" />
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-purple-600 mb-3">
                    <Store size={14} />
                    {item.vendor_name}
                  </div>

                  <h3 className="font-bold text-slate-900 text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500 leading-6 line-clamp-3">
                    {item.message}
                  </p>

                  {item.product_details && (
                    <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                      {item.product_details.image && (
                        <img
                          src={item.product_details.image}
                          alt={item.product_details.title}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      )}

                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">
                          Featured product
                        </p>
                        <p className="text-sm font-bold text-slate-800 truncate">
                          {item.product_details.title}
                        </p>
                        <p className="text-sm text-purple-600 font-semibold">
                          ₹{item.product_details.price}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
