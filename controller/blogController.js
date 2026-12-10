
const Blog = require('../model/blogModel.js');

// Create blog
const createBlog = async (req, res) => {
    try {
        const { title, content, image } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: 'Please fill all required fields'
            });
        }

        const blog = await Blog.create({
            title,
            content,
            image,
            author: req.user._id
        });

        const populatedBlog = await Blog.findById(blog._id)
            .populate("author", "-password");

        res.status(201).json({
            message: 'Blog created successfully',
            blog: populatedBlog
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Get a single blog by ID
const getBlogById = async (req, res) => {
    try {
        const blogId = req.params.id;

        const blog = await Blog.findById(blogId)
            .populate("author", "-password");

        if (!blog) {
            return res.status(404).json({
                message: 'Blog not found'
            });
        }

        res.status(200).json({ blog });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Update blog
const updateBlog = async (req, res) => {
    try {
        const blogId = req.params.id;
        const { title, content, image } = req.body;

        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.status(404).json({
                message: 'Blog not found'
            });
        }

        // Update blog fields
        blog.title = title ?? blog.title;
        blog.content = content ?? blog.content;
        blog.image = image ?? blog.image;

        await blog.save();

        await blog.populate("author", "-password");

        res.status(200).json({
            message: 'Blog updated successfully',
            blog
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Delete blog
const deleteBlog = async (req, res) => {
    try {
        const blogId = req.params.id;

        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.status(404).json({
                message: 'Blog not found'
            });
        }

        await Blog.findByIdAndDelete(blogId);

        res.status(200).json({
            message: 'Blog deleted successfully'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

module.exports = {
    createBlog,
    getBlogById,
    updateBlog,
    deleteBlog
};
