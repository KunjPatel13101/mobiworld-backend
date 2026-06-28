const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  updateOrderStatus,
  getUserOrders,
} = require("../controllers/orderController");

router.post("/create", createOrder);

router.get("/all", getOrders);

router.put(
  "/update/:id",
  updateOrderStatus
);

router.get(
  "/user/:userId",
  getUserOrders
);

module.exports = router;