



import React from "react";
import { createBrowserRouter } from "react-router-dom";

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
  {
    path: "/",
    element: <Layout />,

    children: [

      /* =========================
         PUBLIC PAGES
      ========================= */

      {
        index: true,
        element: <Home />,
      },

      {
        path: "artists",
        element: <Artists />,
      },

      {
        path: "products",
        element: <Products />,
      },

      {
        path: "product/:id",
        element: <ProductDetails />,
      },

      {
        path: "why-artify",
        element: <Why />,
      },

      /* =========================
         LOGIN
      ========================= */

      {
        path: "login",
        element: <Login />,
      },

      /* =========================
         USER REGISTRATION ONLY
      ========================= */

      {
        path: "register",
        element: <RegisterUser />,
      },

      /* =========================
         PROTECTED USER + ADMIN
      ========================= */

      {
        path: "contact",
        element: (
          <ProtectedRoute>
            <Contact />
          </ProtectedRoute>
        ),
      },

      {
        path: "cart",
        element: (
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        ),
      },

      {
        path: "wishlist",
        element: (
          <ProtectedRoute>
            <Wishlist />
          </ProtectedRoute>
        ),
      },

      {
        path: "payment",
        element: (
          <ProtectedRoute>
            <Payment />
          </ProtectedRoute>
        ),
      },

      {
        path: "order-success",
        element: (
          <ProtectedRoute>
            <OrderSuccess />
          </ProtectedRoute>
        ),
      },

      /* =========================
         USER DASHBOARD
      ========================= */

      {
        path: "user-dashboard",
        element: (
          <ProtectedRoute allowedRole="user">
            <UserDashboard />
          </ProtectedRoute>
        ),
      },

      /* =========================
         ADMIN DASHBOARD
      ========================= */

      {
        path: "admin-dashboard",
        element: (
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        ),
      },

      /* =========================
         ADMIN ARTEFACTS
      ========================= */

      {
        path: "admin-artefacts",
        element: (
          <ProtectedRoute allowedRole="admin">
            <AdminArtefacts />
          </ProtectedRoute>
        ),
      },

      /* =========================
         ADMIN BOOKINGS
      ========================= */

      {
        path: "admin-bookings",
        element: (
          <ProtectedRoute allowedRole="admin">
            <AdminBookings />
          </ProtectedRoute>
        ),
      },

      /* =========================
         ADMIN USERS
      ========================= */

      {
        path: "admin-users",
        element: (
          <ProtectedRoute allowedRole="admin">
            <AdminUsers />
          </ProtectedRoute>
        ),
      },

      /* =========================
         ADMIN PRODUCT REQUESTS
      ========================= */

      {
        path: "admin-requests",
        element: (
          <ProtectedRoute allowedRole="admin">
            <AdminRequests />
          </ProtectedRoute>
        ),
      },

      /* =========================
         UNAUTHORIZED
      ========================= */

      {
        path: "unauthorized",
        element: <Unauthorized />,
      },
    ],
  },
]);

export default router;