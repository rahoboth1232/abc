import { memo, useEffect, useState } from "react";
import { TrendingUp, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const { accessToken, user } = useSelector((state) => state.auth);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("access_token"); 
    navigate("/login");
  };
  console.log("token",accessToken)

  return (
    <header className="sticky left-0 top-0 z-50 h-[85px] bg-[#1f1f1f] pt-6">
      <nav>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
                TradeWise
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-[#999] hover:text-pink-500 transition">Features</Link>
              <Link to="/dashboard" className="text-[#999] hover:text-pink-500 transition">Dashboard</Link>
              <Link to="/pricing" className="text-[#999] hover:text-pink-500 transition">Pricing</Link>
              <Link to="/about" className="text-[#999] hover:text-pink-500 transition">About</Link>

              {!accessToken ? (
                <Link to="/login">
                  <button className="xl:py-2.5 xl:px-9 text-white py-2.5 px-6 lg:py-2 lg:px-4 bg-gradient-to-r from-pink-500 to-orange-500 hover:cursor-pointer rounded-3xl">
                    Log In
                  </button>
                </Link>
              ) : (
                <button
                  onClick={handleLogout}
                  className="xl:py-2.5 xl:px-9 py-2.5 px-6 lg:py-2 lg:px-4 bg-gradient-to-r from-pink-500 to-orange-500 hover:cursor-pointer"
                >
                  Logout
                </button>
              )}
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }  border-t border-white/10`}
        >
          <div className="px-4 py-4 space-y-4">
            <Link to="/features" className="block text-[#999] hover:text-pink-500 transition">Features</Link>
            <Link to="/markets" className="block text-[#999] hover:text-pink-500 transition">Markets</Link>
            <Link to="/pricing" className="block text-[#999] hover:text-pink-500 transition">Pricing</Link>
            <Link to="/about" className="block text-[#999] hover:text-pink-500 transition">About</Link>
            {!accessToken ? (
              <Link
                to="/login"
                className="w-full block text-center px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-pink-500 to-orange-400 hover:opacity-90 transition-all"
              >
                Log In
              </Link>
            ) : (
              <button
                onClick={handleLogout}
                className="w-full block text-center px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-pink-500 to-orange-400 hover:opacity-90 transition-all"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default memo(Navbar);
