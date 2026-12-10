const Product = require("../model/productModel.js");

const createProduct = async (req, res) => {
    try {
        const { title, description, image, category, price } = req.body;
        const userId = req.user._id;

        // check if all required fields 
        if (!title || !description || !category || !price) {
            return res.status(400).json({ message: 'please fill all required fields' });            
        }

        // create a new product post
        const product =new Product({
            title,
            description,
            image,
            category,
            price,
            author: req.user._id,
        });

        const populatedProduct = await product.populate("author", "-password");
        await product.save();
        res.status(201).json({ message: 'Product created successfully', product: populatedProduct });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
module.exports = { 
    createProduct 
};