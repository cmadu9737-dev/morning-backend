
const express = require("express");
const router = express.Router();

const {
    createProduct
} = require("../controller/productController.js");

const {
    authenticateUser: protect
} = require("../middleWare/authMiddleWare.js");

// Create a new product
router.post("/create", protect, createProduct);

module.exports = router;
