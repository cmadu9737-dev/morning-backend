
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const userRoute = require("./route/userRoute.js");
const blogRoute = require("./route/blogRoute.js");
const productRoute = require("./route/productRoute.js");

const app = express();

// MIDDLEWARE
app.use(express.json());
app.use(cors());

// HOME ROUTE
app.get("/", (req, res) => {
    res.status(200).send("Hello, Whoba Ogo FOUNDATION! UPDATE");
});

// USER ROUTES
app.use("/api/users", userRoute);

// BLOG ROUTES
app.use("/api/blogs", blogRoute);

// PRODUCT ROUTES
app.use("/api/products", productRoute);

// SERVER CONFIGURATION
const PORT = process.env.PORT || 5000;

// CONNECT DATABASE AND START SERVER
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();
