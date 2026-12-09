import Link from "next/link";

export default function TopVendors() {
  const vendors = [
    {
      id: 1,
      name: "Urban Picks",
      username: "@urban_picks",
      products: 24,
      badge: true,
      category: "Fashion & Lifestyle",
    },
    {
      id: 2,
      name: "Vintage Vibes",
      username: "@vintage_vibes",
      products: 18,
      badge: false,
      category: "Vintage Collection",
    },
    {
      id: 3,
      name: "Craft Corner",
      username: "@craft_corner",
      products: 31,
      badge: true,
      category: "Handcrafted Goods",
    },
    {
      id: 4,
      name: "Thrift Queen",
      username: "@thrift_queen",
      products: 15,
      badge: false,
      category: "Thrift & Fashion",
    },
  ];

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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vendors.map((vendor) => (
            <div
              key={vendor.id}
              className="bg-white rounded-2xl p-7 border border-[#ECE5D9] hover:-translate-y-2 hover:shadow-xl hover:shadow-[#081225]/5 transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 rounded-2xl bg-[#081225] text-[#E6BD70] flex items-center justify-center text-2xl font-bold">
                  {vendor.name.charAt(0)}
                </div>

                {vendor.badge && (
                  <span className="text-xs font-semibold bg-[#F5F1E8] text-[#9A752E] px-3 py-1.5 rounded-full">
                    Verified
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold text-[#081225] mt-6">
                {vendor.name}
              </h3>

              <p className="text-sm text-[#87909D] mt-1">
                {vendor.username}
              </p>

              <p className="text-sm text-[#B68A35] font-medium mt-4">
                {vendor.category}
              </p>

              <div className="border-t border-[#EEEAE2] mt-5 pt-4 flex justify-between items-center">
                <span className="text-sm text-[#87909D]">
                  {vendor.products} Products
                </span>

                <span className="text-[#081225] font-semibold text-sm">
                  Creator <span className="ml-1">↗</span>
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}