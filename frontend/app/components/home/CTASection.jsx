import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#081225] px-8 py-16 md:px-16 md:py-20">

          <div className="absolute -right-20 -top-32 w-96 h-96 rounded-full border border-white/10" />
          <div className="absolute -right-5 -bottom-48 w-96 h-96 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#E6BD70]">
              For independent creators
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mt-5">
              Your products deserve
              <span className="block font-serif italic font-normal text-[#E6BD70]">
                to be discovered.
              </span>
            </h2>

            <p className="text-white/60 mt-6 leading-7 max-w-lg">
              Create your store, showcase your products and connect with
              customers through InstaBazaar.
            </p>

            <Link
              href="/register"
              className="inline-flex items-center gap-3 mt-9 bg-[#E6BD70] text-[#081225] font-bold px-8 py-4 rounded-xl hover:bg-white transition-all duration-300"
            >
              Start Selling Free
              <span>→</span>
            </Link>
          </div>

          <div className="absolute right-16 top-1/2 -translate-y-1/2 hidden lg:block">
            <div className="w-56 h-56 rounded-full border border-[#E6BD70]/30 flex items-center justify-center">
              <div className="w-40 h-40 rounded-full border border-[#E6BD70]/50 flex items-center justify-center">
                <span className="text-7xl text-[#E6BD70]">✦</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}