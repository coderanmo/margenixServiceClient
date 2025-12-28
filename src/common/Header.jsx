import { useEffect, useState } from "react";
import { Menu, X, Home, Layers } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
// import { logoutUser as logoutAction } from "../redux/userSlice"; // adjust path

export default function Header() {
  const [open, setOpen] = useState(false);
  const [userData, setUserData] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const token = useSelector((store) => store.user.tokenClient);
  const apiBaseUrlWeb = import.meta.env.VITE_APIBASEURLWEB;

  const navItems = [
    { name: "Home", icon: <Home size={18} />, link: "/" },
    { name: "Services", icon: <Layers size={18} />, link: "/services" },
  ];

  const pagesDropdown = [
    { name: "Cart", link: "/cart" },
    { name: "Service Form", link: "/check-out" },
  ];

  // ✅ Fetch user data safely
  useEffect(() => {
    if (!token) return;

    axios
      .post(
        `${apiBaseUrlWeb}userauth/user-data`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((res) => {
        setUserData(res.data?.data || null);
      })
      .catch(() => {
        setUserData(null);
      });
  }, [token]);

  const handleLogout = () => {
    dispatch({ type: "user/logout" }); 
    navigate("/");
  };

  

  return (
    <header className="w-full shadow-md bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

        <h1 className="text-2xl font-bold text-blue-600">MarsGenix</h1>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              className="flex items-center gap-1 text-gray-700 hover:text-blue-600"
            >
              {item.icon}
              {item.name}
            </Link>
          ))}

          {/* Pages Dropdown */}
          <div className="relative group">
            <span className="cursor-pointer text-gray-700 hover:text-blue-600">
              Pages
            </span>
            <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-md w-40 p-2">
              {pagesDropdown.map((page) => (
                <Link
                  key={page.name}
                  to={page.link}
                  className="block p-2 rounded hover:bg-gray-100"
                >
                  {page.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Auth Section */}
          {token ? (
            <div className="relative group">
              <button className="py-2">My Account</button>

              <div className="absolute right-0 top-10 w-64 bg-white shadow-xl rounded-xl border p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">

                <p className="text-gray-600 text-sm pb-2 border-b">
                  {userData?.userEmail || "Loading..."}
                </p>

                <Link to="/cart">
                  <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100">
                    My Orders
                  </button>
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 rounded-lg hover:bg-red-50 text-red-600"
                >
                  Logout
                </button>

              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Login
            </Link>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
}
