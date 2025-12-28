export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white py-10 px-6 mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-2xl font-bold text-blue-400">MarsGenix</h2>
          <p className="mt-3 text-gray-300 text-sm md:text-base">
            Your trusted hyperlocal helper platform providing fast and reliable services around you.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-blue-300">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm md:text-base">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/services" className="hover:text-white transition">Services</a></li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-blue-300">Support</h3>
          <ul className="space-y-2 text-gray-300 text-sm md:text-base">
            <li><a href="/help" className="hover:text-white transition">Help Center</a></li>
            <li><a href="/faq" className="hover:text-white transition">FAQ</a></li>
            <li><a href="/privacy" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:text-white transition">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-blue-300">Contact</h3>
          <p className="text-gray-300 text-sm md:text-base">kanpur</p>
          <p className="text-gray-300 text-sm md:text-base">📞 +91......</p>
          <p className="text-gray-300 text-sm md:text-base">✉ anmolyadav@marsgenix.com</p>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center mt-10 border-t border-gray-700 pt-5 text-gray-400 text-sm md:text-base">
        © {new Date().getFullYear()} MarsGenix. All Rights Reserved.
      </div>
    </footer>
  );
}