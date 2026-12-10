
const express = require('express');
const router = express.Router();

const {
    createBlog,
    getBlogById,
    deleteBlog,
    updateBlog
} = require("../controller/blogController.js");

const { authenticateUser: protect } = require("../middleWare/authMiddleWare.js");

// Create a new blog
router.post("/", protect, createBlog);

console.log("protect:", typeof protect);
console.log("createBlog:", typeof createBlog);

// Get a single blog
router.get("/:id", getBlogById);

// Update a blog
router.put("/updateblog/:id", protect, updateBlog);

// Delete a blog
router.delete("/delete/:id", protect, deleteBlog);

module.exports = router;
