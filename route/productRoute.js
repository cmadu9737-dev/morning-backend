
const express = require("express");
const router = express.Router();

const {
    createProduct
} = require("../controller/productController.js");

// Import authentication middleware
const protect = require("../middleWare/authMiddleWare.js");

// Check imported functions
console.log("PROTECT:", typeof protect);
console.log("CREATE PRODUCT:", typeof createProduct);

// Validate handlers
if (typeof protect !== "function") {
    throw new Error("Authentication middleware is not a function");
}

if (typeof createProduct !== "function") {
    throw new Error("createProduct is not exported correctly");
}

// CREATE PRODUCT
router.post("/create", protect, createProduct);

// GET ALL PRODUCTS
router.get("/getAll", createProduct);

// GET PRODUCT BY ID
router.get("/get/:id", createProduct);

// DELETE PRODUCT
router.delete("/delete/:id", protect, createProduct);

// UPDATE PRODUCT
router.put("/update/:id", protect, createProduct);


module.exports = router;
