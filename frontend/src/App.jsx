// //import { useState } from 'react'
// import { createBrowserRouter, RouterProvider,Outlet } from 'react-router';
// import Home from "./pages/Home.jsx";
// import Signup from "./pages/Signup";
// import ProductDetails from "./pages/ProductDetails"
// import Login from "./pages/Login"
// import AddProduct from './admin/AddProduct.jsx';
// import EditProduct from './admin/EditProduct.jsx';
// import ProductList from './admin/ProductList.jsx';
// import Navbar from "./components/Navbar.jsx"
// import Cart from"./pages/Cart.jsx"
// import CheckoutAddress from './pages/CheckoutAddress.jsx';
// import Checkout from './pages/Checkout.jsx';
// import PaymentSuccess from './pages/PaymentSuccess.jsx';
// import OrderSuccess from "./pages/OrderSuccess.jsx"
// import AdminRoute from "./components/AdminRoute.jsx"
// import Wishlist from './pages/Wishlist.jsx';
// import Profile from "./pages/Profile.jsx"
// // import './App.css'

// function Layout() {

//   return (
//     <>
//       <Navbar />
//       <Outlet />
//     </>
//   )
// }




// const router = createBrowserRouter([
//   {
//     element: <Layout />,
//     children: [
//       { path: "/", element: <Home /> },
//       { path: "/login", element: <Login /> },
//       { path: "/signup", element: <Signup /> },
//       { path: "/product/:id", element: <ProductDetails /> },

//       //{ path: "/admin/products", element: <ProductList /> },
//       //{ path: "/admin/products/add/", element: <AddProduct /> },
//       //{ path: "/admin/products/edit/:id", element: <EditProduct /> },
//       {path:"/admin/products",element:<AdminRoute><ProductList /></AdminRoute>},
//       {path:"/admin/products/add",element:<AdminRoute><AddProduct /></AdminRoute>},
//       {path:"/admin/products/edit/:id",element:<AdminRoute><EditProduct /></AdminRoute>},
//       {path:"/cart",element:<Cart/>},
//       {
//         path:"/checkout-address",element:<CheckoutAddress/>
//       },
//       {
//         path:"/checkout",element:<Checkout/>

//       }, 
//       {
//         path:"/payment-success",element:<PaymentSuccess/>

//       },
//       {path:"/order-success/:id",element:<OrderSuccess/>},
//       {path:"/Wishlist", element:<Wishlist/>},
//       {path:"/profile",element:<Profile/>}
//     ]
//   }



// ]);



// export default function App() {
//   return <RouterProvider router={router} />;
// }




import { createBrowserRouter, RouterProvider, Outlet } from "react-router";

import Home from "./pages/Home.jsx";
import Signup from "./pages/Signup";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";

import AddProduct from "./admin/AddProduct.jsx";
import EditProduct from "./admin/EditProduct.jsx";
import ProductList from "./admin/ProductList.jsx";

import Navbar from "./components/Navbar.jsx";
import Cart from "./pages/Cart.jsx";
import CheckoutAddress from "./pages/CheckoutAddress.jsx";
import Checkout from "./pages/Checkout.jsx";
import PaymentSuccess from "./pages/PaymentSuccess.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";

import AdminRoute from "./components/AdminRoute.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Profile from "./pages/Profile.jsx";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/products", element: <Home /> },

      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },

      { path: "/product/:id", element: <ProductDetails /> },

      // Admin routes
      {
        path: "/admin/products",
        element: (
          <AdminRoute>
            <ProductList />
          </AdminRoute>
        ),
      },
      {
        path: "/admin/products/add",
        element: (
          <AdminRoute>
            <AddProduct />
          </AdminRoute>
        ),
      },
      {
        path: "/admin/products/edit/:id",
        element: (
          <AdminRoute>
            <EditProduct />
          </AdminRoute>
        ),
      },

      { path: "/cart", element: <Cart /> },
      { path: "/checkout-address", element: <CheckoutAddress /> },
      { path: "/checkout", element: <Checkout /> },
      { path: "/payment-success", element: <PaymentSuccess /> },
      { path: "/order-success/:id", element: <OrderSuccess /> },
      { path: "/wishlist", element: <Wishlist /> },
      { path: "/profile", element: <Profile /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
