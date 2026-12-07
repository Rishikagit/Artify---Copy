import React from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

import Layout from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";

/* MAIN PAGES */

import Home from "./Home";
import Artists from "./Artists";
import Products from "./Products";
import ProductDetails from "./ProductDetails";
import Why from "./Why";
import Contact from "./Contact";

import Cart from "./Cart";
import Wishlist from "./Wishlist";
import Payment from "./Payment";
import OrderSuccess from "./OrderSuccess";

/* LOGIN + REGISTER */

import Login from "./Login";
import RegisterUser from "./Register";

/* USER */

import UserDashboard from "./UserDashboard";

/* ADMIN */

import AdminDashboard from "./AdminDashboard";
import AdminArtefacts from "./AdminArtefacts";
import AdminBookings from "./AdminBookings";
import AdminUsers from "./AdminUsers";
import AdminRequests from "./AdminRequests";

/* UNAUTHORIZED */

import Unauthorized from "./Unauthorized";

const router = createBrowserRouter([

  /* DEFAULT LOGIN PAGE */

  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },

  /* LOGIN */

  {
    path: "/login",
    element: <Login />,
  },

  /* REGISTER */

  {
    path: "/register",
    element: <RegisterUser />,
  },

  /* USER PAGES */

  {
    element: (
      <ProtectedRoute allowedRole="user">
        <Layout />
      </ProtectedRoute>
    ),

    children: [

      {
        path: "/home",
        element: <Home />,
      },

      {
        path: "/artists",
        element: <Artists />,
      },

      {
        path: "/products",
        element: <Products />,
      },

      {
        path: "/product/:id",
        element: <ProductDetails />,
      },

      {
        path: "/why-artify",
        element: <Why />,
      },

      {
        path: "/contact",
        element: <Contact />,
      },

      {
        path: "/cart",
        element: <Cart />,
      },

      {
        path: "/wishlist",
        element: <Wishlist />,
      },

      {
        path: "/payment",
        element: <Payment />,
      },

      {
        path: "/order-success",
        element: <OrderSuccess />,
      },

      {
        path: "/user-dashboard",
        element: <UserDashboard />,
      },

    ],
  },

  /* ADMIN DASHBOARD */

  {
    path: "/admin-dashboard",
    element: (
      <ProtectedRoute allowedRole="admin">
        <AdminDashboard />
      </ProtectedRoute>
    ),
  },

  /* ADMIN ARTEFACTS */

  {
    path: "/admin-artefacts",
    element: (
      <ProtectedRoute allowedRole="admin">
        <AdminArtefacts />
      </ProtectedRoute>
    ),
  },

  /* ADMIN BOOKINGS */

  {
    path: "/admin-bookings",
    element: (
      <ProtectedRoute allowedRole="admin">
        <AdminBookings />
      </ProtectedRoute>
    ),
  },

  /* ADMIN USERS */

  {
    path: "/admin-users",
    element: (
      <ProtectedRoute allowedRole="admin">
        <AdminUsers />
      </ProtectedRoute>
    ),
  },

  /* ADMIN REQUESTS */

  {
    path: "/admin-requests",
    element: (
      <ProtectedRoute allowedRole="admin">
        <AdminRequests />
      </ProtectedRoute>
    ),
  },

  /* UNAUTHORIZED */

  {
    path: "/unauthorized",
    element: <Unauthorized />,
  },

  /* INVALID URL */

  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },

]);

export default router;