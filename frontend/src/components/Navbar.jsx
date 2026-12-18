
// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router";
// import api from "../api/axios";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const [cartCount, setCartCount] = useState(0);
  
//   // React State for managing the current user object
//   const [user, setUser] = useState(() => {
//     const storedUser = localStorage.getItem("user");
//     return storedUser ? JSON.parse(storedUser) : null;
//   });
  
//   const isAdmin = user?.role?.toLowerCase() === "admin";

//   // 1. Listen for dynamic authentication events (Login/Logout) to switch views instantly
//   useEffect(() => {
//     const handleAuthChange = () => {
//       const storedUser = localStorage.getItem("user");
//       setUser(storedUser ? JSON.parse(storedUser) : null);
//     };

//     window.addEventListener("authChanged", handleAuthChange);
//     window.addEventListener("storage", handleAuthChange);

//     return () => {
//       window.removeEventListener("authChanged", handleAuthChange);
//       window.removeEventListener("storage", handleAuthChange);
//     };
//   }, []);

//   // 2. Fetch cart contents only for regular logged-in users
//   useEffect(() => {
//     if (!user || isAdmin) {
//       setCartCount(0);
//       return;
//     }

//     const loadCart = async () => {
//       try {
//         const res = await api.get("/cart");
//         const total = res.data.items?.reduce(
//           (sum, item) => sum + item.quantity, 0
//         ) || 0;
//         setCartCount(total);
//       } catch (error) {
//         console.error("Failed to load cart:", error);
//         setCartCount(0);
//       }
//     };

//     loadCart();
//     window.addEventListener("cartUpdated", loadCart);

//     return () => {
//       window.removeEventListener("cartUpdated", loadCart);
//     };
//   }, [user?.id, isAdmin]);

//   const logout = () => {
//     localStorage.clear();
//     setUser(null); 
//     setCartCount(0); 
//     // Fire event to notify app state changes
//     window.dispatchEvent(new Event("authChanged"));
//     navigate("/login");
//   };

//   return (
//     <nav className="flex justify-between items-center p-4 bg-white shadow-md border-b border-slate-100">
//       <Link to="/" className="font-extrabold text-xl text-slate-800 tracking-tight">
//         Shop Cart
//       </Link>
      
//       <div className="flex gap-6 items-center">
//         {/* ================= STATE 1: GUEST ================= */}
//         {!user && (
//           <>
//             <Link to="/login" className="text-slate-600 font-medium hover:text-blue-600 transition-colors">
//               Login
//             </Link>
//             <Link to="/signup" className="text-slate-600 font-medium hover:text-blue-600 transition-colors">
//               Signup
//             </Link>
//           </>
//         )}

//         {/* ================= STATE 2: NORMAL USER ================= */}
//         {user && !isAdmin && (
//           <>
//             <Link to="/cart" className="relative text-xl hover:scale-105 transition-transform">
//               👜 {cartCount > 0 && (
//                 <span className="absolute -top-1 -right-2 bg-red-500 text-white rounded-full text-[10px] w-5 h-5 flex items-center justify-center font-bold shadow-sm">
//                   {cartCount}
//                 </span>
//               )}
//             </Link>
            
//             <Link to="/wishlist" className="text-slate-600 font-medium hover:text-pink-500 transition-colors">
//               ❤️ Wishlist
//             </Link>
            
//             <Link to="/profile" className="text-slate-600 font-medium hover:text-blue-500 transition-colors">
//               👤 Profile
//             </Link>
            
//             <button onClick={logout} className="text-slate-600 font-medium hover:text-red-600 transition-colors">
//               Logout
//             </button>
//           </>
//         )}

//         {/* ================= STATE 3: ADMIN ================= */}
//         {user && isAdmin && (
//           <>
//             {/* Optional dashboard indicator for clarity */}
//             <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-md font-semibold tracking-wide uppercase">
//               Admin Mode
//             </span>
//             <button onClick={logout} className="text-slate-600 font-medium hover:text-red-600 transition-colors">
//               Logout
//             </button>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }



import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import api from "../api/axios";

export default function Navbar() {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  // Get logged-in user
  const getStoredUser = () => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  };

  const [user, setUser] = useState(getStoredUser);

  const isAdmin = user?.role?.toLowerCase() === "admin";

  // Listen for login/logout events
  useEffect(() => {
    const handleAuthChange = () => {
      setUser(getStoredUser());
    };

    window.addEventListener("authChanged", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);

    return () => {
      window.removeEventListener("authChanged", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  // Fetch cart only for normal users
  useEffect(() => {
    if (!user || isAdmin) {
      setCartCount(0);
      return;
    }

    const loadCart = async () => {
      try {
        const res = await api.get("/cart");

        const total =
          res.data.items?.reduce(
            (sum, item) => sum + item.quantity,
            0
          ) || 0;

        setCartCount(total);
      } catch (error) {
        console.error("Failed to load cart:", error);
        setCartCount(0);
      }
    };

    loadCart();

    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, [user?._id, user?.id, isAdmin]);

  // Logout
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");

    setUser(null);
    setCartCount(0);

    window.dispatchEvent(new Event("authChanged"));

    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md border-b border-slate-100">

      {/* Logo */}
      <Link
        to="/"
        className="font-extrabold text-xl text-slate-800 tracking-tight"
      >
        Shop Cart
      </Link>

      <div className="flex gap-6 items-center">

        {/* ================= GUEST ================= */}
        {!user && (
          <>
            <Link
              to="/login"
              className="text-slate-600 font-medium hover:text-blue-600 transition-colors"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="text-slate-600 font-medium hover:text-blue-600 transition-colors"
            >
              Signup
            </Link>
          </>
        )}

        {/* ================= NORMAL USER ================= */}
        {user && !isAdmin && (
          <>
            <Link
              to="/products"
              className="text-slate-600 font-medium hover:text-blue-600"
            >
              Products
            </Link>

            <Link
              to="/cart"
              className="relative text-xl hover:scale-105 transition-transform"
            >
              👜

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white rounded-full text-[10px] w-5 h-5 flex items-center justify-center font-bold shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/wishlist"
              className="text-slate-600 font-medium hover:text-pink-500 transition-colors"
            >
              ❤️ Wishlist
            </Link>

            <Link
              to="/profile"
              className="text-slate-600 font-medium hover:text-blue-500 transition-colors"
            >
              👤 Profile
            </Link>

            <button
              onClick={logout}
              className="text-slate-600 font-medium hover:text-red-600 transition-colors"
            >
              Logout
            </button>
          </>
        )}

        {/* ================= ADMIN ================= */}
        {user && isAdmin && (
          <>
            <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-md font-semibold tracking-wide uppercase">
              Admin Mode
            </span>

            {/* Go to Admin Product Management */}
            <Link
              to="/admin/products"
              className="text-slate-600 font-medium hover:text-blue-600 transition-colors"
            >
              Admin Panel
            </Link>

            {/* Go to Public Store */}
            <Link
              to="/products"
              className="text-slate-600 font-medium hover:text-blue-600 transition-colors"
            >
              View Store
            </Link>

            <button
              onClick={logout}
              className="text-slate-600 font-medium hover:text-red-600 transition-colors"
            >
              Logout
            </button>
          </>
        )}

      </div>
    </nav>
  );
}
