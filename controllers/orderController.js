const Order = require("../models/OrderModel");

// Create Order
const createOrder = async (
  req,
  res
) => {
  try {
    const {
      userId,
      items,
      total,
      paymentMethod,
      address,
    } = req.body;

    if (
      !userId ||
      !items ||
      items.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid order data",
      });
    }

    const newOrder =
      await Order.create({
        userId,
        items,
        total,
        paymentMethod,
        address,
        status: "Pending",
      });

    res.status(201).json({
      success: true,
      message:
        "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    console.log(
      "Create Order Error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        error.message,
    });
  }
};

// Get All Orders (Admin)
const getOrders = async (
  req,
  res
) => {
  try {
    const orders =
      await Order.find()
        .sort({
          createdAt: -1,
        });

    res.status(200).json({
      success: true,
      count:
        orders.length,
      orders,
    });
  } catch (error) {
    console.log(
      "Get Orders Error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        error.message,
    });
  }
};

// Update Order Status
const updateOrderStatus =
  async (req, res) => {
    try {
      const { status } =
        req.body;

      const order =
        await Order.findByIdAndUpdate(
          req.params.id,
          {
            status,
          },
          {
            new: true,
          }
        );

      if (!order) {
        return res.status(404).json({
          success: false,
          message:
            "Order not found",
        });
      }

      res.status(200).json({
        success: true,
        message:
          "Order status updated successfully",
        order,
      });
    } catch (error) {
      console.log(
        "Update Order Error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

// Get Single User Orders
const getUserOrders =
  async (req, res) => {
    try {
      const orders =
        await Order.find({
          userId:
            req.params.userId,
        }).sort({
          createdAt: -1,
        });

      res.status(200).json({
        success: true,
        count:
          orders.length,
        orders,
      });
    } catch (error) {
      console.log(
        "Get User Orders Error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus,
  getUserOrders,
};