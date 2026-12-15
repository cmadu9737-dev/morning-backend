const Product = require("../model/productModel.js");


// create a product
const createProduct = async (req, res) => {
    try {
        const { title, description, image, category, price } = req.body;
        const userId     = req.user._id;
        // check required fields
        if (!title || !description || !price) {
            return res.status(400).json({ message: "Please fill in all required fields" });
        }
        // create new product
        const product = new Product({
            title,
            description,
            image,
            category,
            price,
            author: req.user._id,
        });
        // populate the author field with user details
        const populatedProduct = await product.populate("author", "-password")
        await product.save();
        res.status(201).json({ message: "Product post created successfully", product: populatedProduct,});
     } catch (error) {
        console.error(error);
        res.status(500).json({ message: " server error" });
    }
};
// get all products
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate("author", "-password");
        res.status(200).json({ products });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: " server error" });
    }
};
// // Get product by ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate("author", "-password");
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ product });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
// // Delete product by ID
const deleteProductById = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
// // update product by id
const updateProductById = async (req, res) => {
 try {
     const { title,
             description,
             image,
             category,
             price } = req.body;
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { title, description, image, category, price },
            { new: true }
        ).populate("author", "-password");

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

    res.status(200).json({ message: "Product updated successfully", product });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    deleteProductById,
    updateProductById
};