
const Blog = require("../model/blogModel.js");

// CREATE BLOG
const createBlog = async (req, res) => {
    try {
        const { title, content, image, category } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            });
        }

        const blog = await Blog.create({
            title,
            content,
            image,
            category,
            author: req.user._id
        });

        const populatedBlog = await Blog.findById(blog._id)
            .populate("author", "-password");

        return res.status(201).json({
            message: "Blog post created successfully",
            blog: populatedBlog
        });

    } catch (error) {
        console.error("Create Blog Error:", error);

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// GET ALL BLOGS
const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find()
            .populate("author", "-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Blogs retrieved successfully",
            count: blogs.length,
            blogs
        });

    } catch (error) {
        console.error("Get All Blogs Error:", error);

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// GET BLOG BY ID
const getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id)
            .populate("author", "-password");

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        return res.status(200).json({
            message: "Blog retrieved successfully",
            blog
        });

    } catch (error) {
        console.error("Get Blog Error:", error);

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// DELETE BLOG BY ID
const deleteBlogById = async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        return res.status(200).json({
            message: "Blog deleted successfully"
        });

    } catch (error) {
        console.error("Delete Blog Error:", error);

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// UPDATE BLOG BY ID
const updateBlogById = async (req, res) => {
    try {
        const { title, content, image, category } = req.body;

        const blog = await Blog.findByIdAndUpdate(
            req.params.id,
            {
                title,
                content,
                image,
                category
            },
            {
                new: true,
                runValidators: true
            }
        ).populate("author", "-password");

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        return res.status(200).json({
            message: "Blog updated successfully",
            blog
        });

    } catch (error) {
        console.error("Update Blog Error:", error);

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// EXPORT CONTROLLERS
module.exports = {
    createBlog,
    getAllBlogs,
    getBlogById,
    deleteBlogById,
    updateBlogById
};
