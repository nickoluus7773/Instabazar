"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Content */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E7DFD0] px-4 py-2 text-sm text-[#76664B] font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-[#D9A441]" />
              A marketplace for independent creators
            </div>

            <h1 className="text-[#081225] text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
              Discover things
              <br />
              <span className="font-serif italic font-normal text-[#B68A35]">
                worth finding.
              </span>
            </h1>

            <p className="mt-7 text-lg text-[#647084] leading-8 max-w-lg">
              Explore unique products from independent creators and discover
              the people behind every store. Your next favourite find starts here.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#081225] text-white font-semibold hover:bg-[#172943] transition-all duration-300 shadow-lg shadow-[#081225]/10"
              >
                Explore Collection
                <span>→</span>
              </Link>

              <Link
                href="/vendors"
                className="inline-flex items-center justify-center px-7 py-4 rounded-xl border border-[#D8CEBD] text-[#081225] font-semibold hover:bg-white transition-all duration-300"
              >
                Meet Our Vendors
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-[#DED6C8] pt-7">
              <div>
                <p className="text-2xl font-bold text-[#081225]">Unique</p>
                <p className="text-sm text-[#87909D] mt-1">Independent finds</p>
              </div>
              <div className="w-px h-10 bg-[#DED6C8]" />
              <div>
                <p className="text-2xl font-bold text-[#081225]">Direct</p>
                <p className="text-sm text-[#87909D] mt-1">Connect with sellers</p>
              </div>
              <div className="w-px h-10 bg-[#DED6C8]" />
              <div>
                <p className="text-2xl font-bold text-[#081225]">Personal</p>
                <p className="text-sm text-[#87909D] mt-1">Discover real creators</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute -top-8 -right-5 w-64 h-64 bg-[#E7D6B5] rounded-full blur-3xl opacity-60" />

            <div className="relative bg-white rounded-[2rem] p-4 shadow-2xl shadow-[#081225]/10 rotate-1">
              <div className="relative overflow-hidden rounded-[1.5rem] bg-[#EDE8DE]">
                <Image
                  src="/images/heroimg1.png"
                  alt="Discover unique products on InstaBazaar"
                  width={800}
                  height={800}
                  priority
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="flex justify-between items-center px-3 py-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#A18B65]">
                    Curated discoveries
                  </p>
                  <p className="font-semibold text-[#081225] mt-1">
                    Find something different.
                  </p>
                </div>
                <div className="w-11 h-11 rounded-full bg-[#F5F1E8] flex items-center justify-center text-xl text-[#B68A35]">
                  ✦
                </div>
              </div>
            </div>

          
          </div>

        </div>
      </div>
    </section>
  );
}