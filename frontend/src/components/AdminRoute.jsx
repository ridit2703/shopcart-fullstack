// import {Navigate}from "react-router";
// export default function AdminRoute({children}){
//     const user=JSON.parse(
//         localStorage.getItem("user")
//     );
//     if(!user){
//         return<Navigate to="/login"/>
//     }
//     if(user.role!=="admin"){
//         return <Navigate to="/"/>
//     }
//     return children;
// }


import { Navigate } from "react-router";

export default function AdminRoute({ children }) {
  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch (error) {
    console.error("Invalid user data:", error);
  }

  // If user is not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If user is not admin
  if (user.role?.toLowerCase() !== "admin") {
    return <Navigate to="/products" replace />;
  }

  // Allow admin
  return children;
}
