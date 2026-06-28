const Order = require("../models/OrderModel");

// Create Order
const createOrder = async (req, res) => {
  try {
    const {
      userId,
      items,
      total,
      paymentMethod,
      address,
    } = req.body;

    const newOrder = new Order({
      userId,
      items,
      total,
      paymentMethod,
      address,
    });

    await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Orders
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find();

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Order Status
const updateOrderStatus = async (
  req,
  res
) => {
  try {
    const { status } = req.body;

    const order =
      await Order.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );

    res.status(200).json({
      success: true,
      message:
        "Order status updated",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get User Orders
const getUserOrders = async (
  req,
  res
) => {
  try {
    const orders =
      await Order.find({
        userId: req.params.userId,
      });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus,
  getUserOrders,
};