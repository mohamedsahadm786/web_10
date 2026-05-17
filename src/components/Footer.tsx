import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="go-to-downloads" className="bg-white border-t border-[#0a3d5c]/10 py-12">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col items-center gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#229ada]" />
          <span className="font-bold text-xl tracking-[0.15em] text-[#0a3d5c] uppercase">ALLUVI</span>
        </Link>

        {/* Nav links */}
        <div className="flex flex-wrap justify-center gap-6 text-[0.78rem] font-semibold tracking-widest text-[#0a3d5c] uppercase">
          <a href="/#about" className="hover:text-[#229ada] transition-colors">About</a>
          <a href="/#products" className="hover:text-[#229ada] transition-colors">Products</a>
          <a href="/#why-us" className="hover:text-[#229ada] transition-colors">Why Us</a>
          <a href="/#contact" className="hover:text-[#229ada] transition-colors">Contact</a>
          <Link to="/shop" className="hover:text-[#229ada] transition-colors">Shop</Link>
        </div>

        {/* Bottom */}
        <p className="text-[0.75rem] text-[#0a3d5c]/50 tracking-wider text-center">
          © {year} Alluvi. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
