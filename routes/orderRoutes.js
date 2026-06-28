const express =
  require("express");

const router =
  express.Router();

const {
  createOrder,
  getOrders,
  updateOrderStatus,
  getUserOrders,
} = require("../controllers/orderController");

// Create Order
router.post(
  "/create",
  createOrder
);

// Get All Orders
router.get(
  "/all",
  getOrders
);

// Update Order Status
router.put(
  "/update/:id",
  updateOrderStatus
);

// Get User Orders
router.get(
  "/user/:userId",
  getUserOrders
);

module.exports =
  router;