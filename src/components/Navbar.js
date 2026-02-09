import { Link } from "react-router-dom";

const Navbar = () => {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-600 text-white z-50">
      <div className="max-w-7xl mx-auto px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" onClick={handleScrollTop}>
          <img src="/image.png" className="h-20 w-auto absolute -top-2 contrast-150 brightness-110" />
        </Link>

        {/* Menu */}
        <div className="flex gap-4 text-sm font-semibold">
          <Link to="/" onClick={handleScrollTop} className="px-4 py-2 hover:bg-blue-700 rounded">
            HOME
          </Link>

          <Link to="/about" onClick={handleScrollTop} className="px-4 py-2 hover:bg-blue-700 rounded">
            ABOUT
          </Link>

          <Link to="/services" onClick={handleScrollTop} className="px-4 py-2 hover:bg-blue-700 rounded">
            CAREER
          </Link>

          <Link to="/contact" onClick={handleScrollTop} className="px-4 py-2 hover:bg-blue-700 rounded">
            CONTACT
          </Link>

          <Link to="/feedback" onClick={handleScrollTop} className="px-4 py-2 hover:bg-blue-700 rounded">
            FEEDBACK
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
