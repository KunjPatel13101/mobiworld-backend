const express =
  require("express");

const {
  registerUser,
  loginUser,
  getAllUsers,
  deleteUser,
  toggleUserStatus,
} = require("../controllers/userController");

const router =
  express.Router();

router.post(
  "/register",
  registerUser
);

router.post(
  "/login",
  loginUser
);

router.get(
  "/all",
  getAllUsers
);

router.delete(
  "/delete/:id",
  deleteUser
);

router.put(
  "/status/:id",
  toggleUserStatus
);

module.exports = router;