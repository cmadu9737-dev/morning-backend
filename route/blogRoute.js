
const express = require("express");
const router = express.Router();

const blogController = require("../controller/blogController.js");
const protect = require("../middleWare/authMiddleWare.js");

// DEBUG: Check imported functions
console.log("BLOG CONTROLLER:", blogController);
console.log("PROTECT MIDDLEWARE:", typeof protect);

console.log("CREATE BLOG:", typeof blogController.createBlog);
console.log("GET ALL BLOGS:", typeof blogController.getAllBlogs);
console.log("GET BLOG:", typeof blogController.getBlogById);
console.log("DELETE BLOG:", typeof blogController.deleteBlogById);
console.log("UPDATE BLOG:", typeof blogController.updateBlogById);

// Validate middleware and controllers
if (typeof protect !== "function") {
    throw new Error("protect middleware is not a function. Check authMiddleWare.js");
}

Object.entries(blogController).forEach(([name, handler]) => {
    if (typeof handler !== "function") {
        throw new Error(`${name} is not a function. Check blogController.js exports.`);
    }
});

// CREATE BLOG
router.post("/create", protect, blogController.createBlog);

// GET ALL BLOGS
router.get("/getAll", blogController.getAllBlogs);

// GET BLOG BY ID
router.get("/get/:id", blogController.getBlogById);

// DELETE BLOG
router.delete("/delete/:id", protect, blogController.deleteBlogById);

// UPDATE BLOG
router.put("/update/:id", protect, blogController.updateBlogById);

module.exports = router;
