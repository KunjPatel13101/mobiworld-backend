const express =
  require("express");
const cors =
  require("cors");
const dotenv =
  require("dotenv");
const connectDB =
  require("./config/db");

const userRoutes =
  require("./routes/userRoutes");
const productRoutes =
  require("./routes/productRoutes");
const orderRoutes =
  require("./routes/orderRoutes");

dotenv.config();

const app = express();

// Database Connect
connectDB();

// Middleware
app.use(
  cors({
    origin: "*",
    methods: [
      "GET",
      "POST",
      "PUT",
      "DELETE",
    ],
    credentials: true,
  })
);

app.use(
  express.json()
);

// Routes
app.use(
  "/api/user",
  userRoutes
);

app.use(
  "/api/products",
  productRoutes
);

app.use(
  "/api/orders",
  orderRoutes
);

// Default Route
app.get("/", (req, res) => {
  res.send(
    "Backend Running..."
  );
});

// Port
const PORT =
  process.env.PORT ||
  5000;

// Listen
app.listen(
  PORT,
  "0.0.0.0",
  () => {
    console.log(
      `Server running on ${PORT}`
    );
  }
);