export default function Footer() {
  return (
    <footer className="bg-[#8d785f] text-white py-14 border-t border-[#d7c8b6] mt-12">
      <div className="max-w-5xl mx-auto px-6 text-center space-y-8">
        {/* Brand */}
        <div>
          <h3 className="text-3xl font-semibold mb-2">Kaleem & Sons</h3>
          <p className="text-sm text-white/90">
            Elevating your performance with timeless, high-quality sportswear.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-8">
          <a href="#" className="hover:text-[#3d2906] transition">
            Instagram
          </a>
          <a href="#" className="hover:text-[#3d2906] transition">
            Facebook
          </a>
          <a href="#" className="hover:text-[#3d2906] transition">
            Twitter
          </a>
        </div>

        {/* Contact Info */}
        <div className="space-y-1">
          <h4 className="text-lg font-semibold">Contact</h4>
          <p className="text-sm">📍 45 Saddar Road, Sialkot, Pakistan</p>
          <p className="text-sm">📞 +92 300 1234567</p>
          <p className="text-sm">✉️ info@kaleemandsons.com</p>
        </div>

        {/* Copyright */}
        <p className="text-xs text-white/80 pt-4 border-t border-white/20 mt-6">
          © {new Date().getFullYear()} Kaleem & Sons. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
