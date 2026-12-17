import Link from "next/link";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import InquirySection from "@/components/InquirySection";

const listings = [
  {
    id: 2,
    title: "Pinch-A-Penny – Margate, FL",
    location: "Margate, Florida",
    state: "Florida",
    image: "/margate.png",
    annualSales: "$626,000",
    askingPrice: "$265,000",
    cashflow: "$99,282",
    status: "Active",
    highlights: [
      "$626K in 2025 sales",
      "Cash Flow (SDE): $99,282",
      "Consistent retail sales",
      "Undeveloped service territory of 6,500+ pools",
      "Low overhead with high growth potential",
    ],
    description:
      "A compelling Pinch-A-Penny opportunity in Margate, FL with consistent retail performance and a massively underdeveloped pool service territory of over 6,500 pools. The low overhead structure makes this an ideal acquisition for an owner-operator looking to scale service revenue quickly.",
  },
  {
    id: 3,
    title: "South FL – Premium Retail Pool Store with Service Routes!",
    location: "Broward County, FL",
    state: "Florida",
    image: "/florida pool store.webp",
    annualSales: null,
    askingPrice: "$1,350,000",
    cashflow: "$474,950",
    status: "Active",
    highlights: [
      "Cash Flow (SDE): $474,950",
      "335 recurring weekly pool service accounts",
      "Full service: chemicals, equipment, cleaning, repair & resurfacing",
      "Long-term lease through October 2030",
      "$400,000 seller financing available for qualified buyers",
      "Owner-operator required — not SBA eligible",
    ],
    description:
      "A high-volume, mature franchise operation in Broward County's dense residential pool market — one of the highest pool-per-household concentrations in the country. Over $2M in annual sales, 335 recurring weekly service accounts, and a full team of owner-operators, retail, and field staff make this a turnkey acquisition with immediate, substantial cash flow.",
  },
  {
    id: 4,
    title: "Pinch A Penny – Orlando Area",
    location: "Orlando Area, FL",
    state: "Florida",
    image: "/PAP generic.jpg",
    annualSales: null,
    askingPrice: "$1,250,000",
    cashflow: "$425,000",
    status: "Active",
    highlights: [
      "161 recurring weekly service accounts",
      "Multiple revenue streams: retail, cleaning, repairs/installs & resurfacing",
      "Turnkey operation with 8 trained employees in place",
      "Under 3.00x cashflow in one of Florida's hottest pool store markets",
    ],
    description:
      "A turnkey Pinch A Penny opportunity in the Orlando area with 161 weekly recurring service accounts, multiple revenue streams, and a fully trained team of 8 employees. At $1.25M against $425K in seller's discretionary earnings, this listing offers an exceptional cash-flow-to-price ratio in one of Florida's hottest pool store markets.",
  },
  {
    id: 5,
    title: "Turn-Key Pinch A Penny Franchise & Service Routes — Metro Orlando!",
    location: "Polk County, FL",
    state: "Florida",
    image: "/orlando.png",
    annualSales: "$980,511",
    askingPrice: "$590,000",
    cashflow: "Contact for Details",
    status: "Active",
    highlights: [
      "ONLY retail pool supply store in town",
      "Assigned territory of 2,800+ pools to develop",
      "Efficient 975 sq ft retail footprint with off-site storage",
      "$40,000 inventory (not included in asking price)",
      "Owner-operator required — no SBA or conventional financing",
    ],
    description:
      "A consistent, recession-resistant Pinch A Penny franchise in one of Central Florida's fastest-growing communities. Clean, organized, and move-in ready with an assigned territory of 2,800+ pools to further develop service operations — and the only retail pool supply store in town.",
  },
  {
    id: 6,
    title: "Pinch A Penny – Duval County",
    location: "Duval County, FL",
    state: "Florida",
    image: "/papbasic1.jpg",
    annualSales: "$1,230,000",
    askingPrice: "$685,000",
    cashflow: null,
    status: "Active",
    highlights: [
      "126 active weekly pool service accounts in place",
      "Upscale plaza surrounded by strong household income demographics",
      "Lease secured through 2029 with low occupancy costs",
      "Organized 6–7 person team across retail, cleaning, and repair departments",
    ],
    description:
      "A well-established Pinch A Penny in a high-traffic, high average household income demographic, backed by a stable base of weekly service accounts & huge upside to develop service! Seeking an owner-operator to combine steady retail, weekly cleaning, and repair/resurfacing revenue streams in a great, growing market.",
  },
  {
    id: 7,
    title: "Pinch A Penny – North Central Florida",
    location: "North Central Florida",
    state: "Florida",
    image: "/papbasic2.jpg",
    annualSales: "$2.1M–$2.5M",
    askingPrice: "$1,030,000",
    cashflow: null,
    status: "Active",
    underContract: true,
    highlights: [
      "$2.1M–$2.5M consistent historical revenue",
      "154 weekly service accounts within a 3,500-pool territory",
      "6 service vehicles + 2 trailers included - all the infrastructure ready for growth!",
      "Long-term, affordable lease in a high-demand market - RARE opportunity!",
    ],
    description:
      "A long-established Pinch A Penny with consistently high revenue, a large retail space, plus reliable management roles in place for an incoming buyer. Comes with a sizable, underdeveloped service territory and the fleet/staffing already in place to grow it, plus a long-term, affordable lease that locks in stability for years to come.",
  },
  {
    id: 8,
    title: "Pinch A Penny – Miami",
    location: "Miami, Florida",
    state: "Florida",
    image: "/papbasic1.jpg",
    annualSales: "$662,000",
    askingPrice: "$199,000",
    cashflow: null,
    status: "Active",
    highlights: [
      "$662K in 2025 sales",
      "51 weekly recurring pool service accounts",
      "$8,000/month in recurring service revenue",
      "Two service trucks included in sale",
      "Experienced, trained staff in place",
      "Prime territory covering The Roads, Coconut Grove & Coral Gables",
      "Priced for quick sale",
    ],
    description:
      "A rare, priced-to-sell Pinch A Penny opportunity in one of Miami's most desirable service territories. This location combines steady retail performance with a well-developed pool service route of 51 weekly accounts generating $8,000 in recurring monthly revenue. Complete with two service trucks and an experienced, trained staff already in place, this is a true turnkey acquisition for an owner-operator ready to step in and run.",
  },
  {
    id: 9,
    title: "Pinch A Penny – Titusville",
    location: "Titusville, Florida",
    state: "Florida",
    image: "/PAP generic.jpg",
    annualSales: "$2,600,000",
    askingPrice: "$1,700,000",
    cashflow: "$442,000",
    status: "Active",
    highlights: [
      "$2.6M in annual sales",
      "$442K 2025 cashflow",
      "HUGE pool routes generating over $500,000/year",
      "Rapidly growing remodel/resurface department",
      "Expert staff and management in place",
      "Streamlined, efficient processes for incoming buyer",
    ],
    description:
      "Don't miss this MASSIVE, mature, cash-flowing pool business located along Florida's Space Coast! Expert staff and management is in place that runs the business. The processes are streamlined and efficient for incoming buyer. Consistently solid Retail store + HUGE pool routes generating over $500,000/year + a rapidly growing Remodel/Resurface department: Multiple streams of revenue!",
  },
  {
    id: 10,
    title: "Sarasota County Pinch A Penny",
    location: "Sarasota County, FL",
    state: "Florida",
    image: "/papbasic2.jpg",
    annualSales: "$1.45M",
    askingPrice: "$895,000",
    cashflow: "$281,000",
    status: "Active",
    highlights: [
      "Cash Flow (SDE): $281,000",
      "~215 weekly pool service accounts – only ~4% of the 5,375 pools in the territory, huge room to grow",
      "Store fully rebuilt in 2025 (new roof, A/C, flooring, fixtures, registers & signage)",
      "5 wrapped service vehicles included in the sale",
      "Experienced staff in place",
      "Upside to add resurfacing/renovation services",
    ],
    description:
      "A long-established Pinch A Penny in an affluent, pool-heavy coastal market, with a fully renovated store and a renewed franchise agreement. Approximately 215 weekly pool service accounts provide a strong recurring revenue base! Growing the routes + adding Resurfacing & Renovation show HUGE potential.",
  },
];

const statusStyles: Record<string, React.CSSProperties> = {
  Active:  { backgroundColor: "#dcfce7", color: "#15803d" },
  Pending: { backgroundColor: "#fef9c3", color: "#a16207" },
  Sold:    { backgroundColor: "#f1f5f9", color: "#64748b" },
};

export default function HomePage() {
  return (
    <>
      {/* ── Page header ───────────────────────────────────────── */}
      <section style={{ backgroundColor: "#0c2340", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col gap-5">
            <div>
              <span
                className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3"
                style={{ backgroundColor: "rgba(30,144,255,0.18)", color: "#7eb8f7" }}
              >
                Pinch A Penny Pool Store Resale Specialist
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Pool Stores <span style={{ color: "#1e90ff" }}>For Sale</span>
              </h1>
              <p className="mt-2 text-sm" style={{ color: "#94a3b8" }}>
                Sheldon Kirk · FL · TX · AZ · GA · LA · AL · NC · NV
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:w-auto">
              <a
                href="#notify"
                className="btn-glow text-white font-semibold px-5 py-3 rounded-lg text-sm text-center"
                style={{ backgroundColor: "#1e90ff" }}
              >
                Buyer / Seller / New Location
              </a>
              <a
                href="tel:7272348296"
                className="flex items-center justify-center gap-2 font-semibold px-5 py-3 rounded-lg text-sm border transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.2)", color: "#e2e8f0" }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" style={{ color: "#1e90ff" }}>
                  <path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 012.43 8.326 13.019 13.019 0 012 5V3.5z" clipRule="evenodd" />
                </svg>
                727-234-8296
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Listings ─────────────────────────────────────────── */}
      <section id="listings" className="py-10 sm:py-16" style={{ backgroundColor: "#f8fafc" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#1e90ff" }}>
              Active Listings
            </span>
            <h2 className="text-3xl font-bold mt-1" style={{ color: "#0c2340" }}>
              Pool Stores Available Now
            </h2>
          </div>

          {listings.length === 0 ? (
            <div className="text-center py-20 text-slate-500 bg-white rounded-2xl border" style={{ borderColor: "#e2e8f0" }}>
              <p className="text-lg font-medium mb-2">No listings available at this time.</p>
              <p className="text-sm">
                <a href="#notify" style={{ color: "#1e90ff" }}>Sign up below</a> to be notified the moment a new listing hits the market in your area.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-2">
              {listings.map((listing) => (
                <div
                  key={listing.id}
                  className="card-lift bg-white rounded-2xl overflow-hidden"
                  style={{ border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}
                >
                  {"underContract" in listing && listing.underContract && (
                    <div
                      className="px-6 py-5 text-center text-3xl font-extrabold uppercase tracking-widest"
                      style={{ backgroundColor: "#facc15", color: "#0c2340" }}
                    >
                      Under-Contract
                    </div>
                  )}
                  {/* Card header */}
                  <div
                    className="px-6 py-5"
                    style={{ background: "linear-gradient(to right, #0c2340, #1a3a5c)" }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-bold text-white mb-1">{listing.title}</h2>
                        <div className="flex items-center gap-1.5 text-slate-300 text-sm">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#1e90ff" className="w-4 h-4">
                            <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
                          </svg>
                          {listing.location}
                        </div>
                      </div>
                      <span
                        className="text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap"
                        style={statusStyles[listing.status]}
                      >
                        {listing.status}
                      </span>
                    </div>
                  </div>

                  {/* Financials */}
                  <div className="grid grid-cols-2 border-b" style={{ borderColor: "#f1f5f9" }}>
                    <div className="px-6 py-4 border-r" style={{ borderColor: "#f1f5f9" }}>
                      <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                        {listing.annualSales ? "Annual Sales" : "Cashflow"}
                      </div>
                      <div className="text-2xl font-bold" style={{ color: "#0c2340" }}>
                        {listing.annualSales ?? listing.cashflow}
                      </div>
                    </div>
                    <div className="px-6 py-4">
                      <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Asking Price</div>
                      <div className="text-2xl font-bold" style={{ color: "#1e90ff" }}>{listing.askingPrice}</div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <p className="text-slate-600 text-sm leading-relaxed mb-3">{listing.description}</p>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Key Highlights</h4>
                    <div className="flex gap-4 mb-4">
                      <ul className="space-y-1.5 flex-1">
                        {listing.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#1e90ff" className="w-4 h-4 mt-0.5 shrink-0">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                            </svg>
                            <span className="text-slate-700">{h}</span>
                          </li>
                        ))}
                      </ul>
                      {listing.image && (
                        <div
                          className="relative shrink-0 rounded-lg overflow-hidden self-start w-24 h-24 sm:w-36 sm:h-36"
                          style={{ backgroundColor: "#f1f5f9" }}
                        >
                          <Image
                            src={listing.image}
                            alt={listing.title}
                            fill
                            sizes="(max-width: 640px) 96px, 144px"
                            className="object-contain"
                          />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href="#contact"
                        className="btn-glow flex-1 text-center text-white font-semibold py-2.5 px-4 rounded-lg text-sm"
                        style={{ backgroundColor: "#1e90ff" }}
                      >
                        Inquire About This Listing
                      </a>
                      <a
                        href="tel:7272348296"
                        className="flex items-center justify-center gap-2 border font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
                        style={{ borderColor: "#0c2340", color: "#0c2340" }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                          <path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 012.43 8.326 13.019 13.019 0 012 5V3.5z" clipRule="evenodd" />
                        </svg>
                        Call Now
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <InquirySection />

      {/* ── Contact ──────────────────────────────────────────── */}
      <section id="contact" className="py-12 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#1e90ff" }}>
              Interested in a Listing?
            </span>
            <h2 className="text-3xl font-bold mt-2 mb-3" style={{ color: "#0c2340" }}>
              Contact Sheldon Directly
            </h2>
            <p className="text-slate-600">
              Fill out the form and Sheldon will respond within 24 hours. Or reach him directly at{" "}
              <a href="tel:7272348296" className="font-semibold hover:underline" style={{ color: "#1e90ff" }}>727-234-8296</a>
              {" "}or{" "}
              <a href="mailto:skmergers@gmail.com" className="font-semibold hover:underline" style={{ color: "#1e90ff" }}>skmergers@gmail.com</a>.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 sm:p-8 border" style={{ borderColor: "#e2e8f0", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
