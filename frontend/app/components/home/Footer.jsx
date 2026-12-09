import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#081225] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

          <div>
            <h3 className="text-2xl font-bold tracking-tight">
              Insta<span className="text-[#E6BD70]">Bazaar.</span>
            </h3>

            <p className="text-white/50 mt-5 leading-7 max-w-xs text-sm">
              Discover unique products, support independent creators and
              connect directly with the people behind every store.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-5">Marketplace</h4>

            <ul className="space-y-4 text-sm text-white/50">
              <li><Link href="/gallery" className="hover:text-[#E6BD70] transition">Explore Gallery</Link></li>
              <li><Link href="/vendors" className="hover:text-[#E6BD70] transition">Discover Vendors</Link></li>
              <li><Link href="/register" className="hover:text-[#E6BD70] transition">Become a Seller</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-5">Company</h4>

            <ul className="space-y-4 text-sm text-white/50">
              <li><Link href="/aboutn" className="hover:text-[#E6BD70] transition">About Us</Link></li>
              <li><Link href="/reviews" className="hover:text-[#E6BD70] transition">Community</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-5">Legal</h4>

            <ul className="space-y-4 text-sm text-white/50">
              <li><Link href="/privacy-policy" className="hover:text-[#E6BD70] transition">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-[#E6BD70] transition">Terms & Conditions</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 mt-14 pt-7 flex flex-col sm:flex-row justify-between gap-4 text-sm text-white/40">
          <p>© 2026 InstaBazaar. All rights reserved.</p>
          <p>Made for independent creators.</p>
        </div>

      </div>
    </footer>
  );
}