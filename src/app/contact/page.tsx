import { images } from "@/data/content";
import Image from "next/image";

export const metadata = {
  title: "Contact Us | Comptech Compressors",
  description: "Get in touch with Comptech for air compressor solutions and quotes.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative bg-[#0d3b66] text-white py-16">
        <div className="max-w-screen-xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
          <p className="text-blue-200 max-w-xl">
            Let us help you find the perfect compressed air solution to your needs.
          </p>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <Image
              src={images.logo}
              alt="Comptech"
              width={200}
              height={48}
              className="mb-8"
            />
            <div className="space-y-6">
              <div>
                <h2 className="font-bold text-[#0d3b66] text-lg mb-1">Phone</h2>
                <a href="tel:+918980330044" className="text-gray-600 hover:text-[#dd3333]">
                  +91 – 89803 30044
                </a>
              </div>
              <div>
                <h2 className="font-bold text-[#0d3b66] text-lg mb-1">Email</h2>
                <a
                  href="mailto:sales4@comptechcompressor.in"
                  className="text-gray-600 hover:text-[#dd3333]"
                >
                  sales4@comptechcompressor.in
                </a>
              </div>
              <div>
                <h2 className="font-bold text-[#0d3b66] text-lg mb-1">Address</h2>
                <p className="text-gray-600 leading-relaxed">
                  Zak Industrial Zone, outskirts of Ahmedabad,
                  <br />
                  Gujarat, India
                </p>
              </div>
              <div>
                <h2 className="font-bold text-[#0d3b66] text-lg mb-1">Company</h2>
                <p className="text-gray-600">
                  Comptech Equipments Limited (CEL) — established 1966, ISO 9001:2008
                </p>
              </div>
            </div>
          </div>

          <form className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-[#0d3b66] mb-6">Request A Quote</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0d3b66]/30 focus:border-[#0d3b66] outline-none"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  id="company"
                  type="text"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0d3b66]/30 focus:border-[#0d3b66] outline-none"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0d3b66]/30 focus:border-[#0d3b66] outline-none"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0d3b66]/30 focus:border-[#0d3b66] outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="requirement"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Your Requirement
                </label>
                <textarea
                  id="requirement"
                  rows={4}
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0d3b66]/30 focus:border-[#0d3b66] outline-none resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-[#dd3333] hover:bg-[#c42b2b] text-white font-bold rounded-lg transition-colors"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
