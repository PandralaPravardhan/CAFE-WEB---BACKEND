import Product from "../models/product_model.js";


// ADD PRODUCT
export const addProduct = async (req, res) => {

    try {

        const {
            name,
            description,
            price,
            category,
            image,
        } = req.body;

        const product = await Product.create({
            name,
            description,
            price,
            category,
            image,
        });

        res.status(201).json({
            message: "Product added successfully",
            product,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};


// GET ALL PRODUCTS
export const getProducts = async (req, res) => {

    try {

        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};

export const deleteProduct = async (req, res) => {


try {

    const product = await Product.findById(req.params.id);

    if (!product) {

        return res.status(404).json({
            message: "Product not found"
        });

    }

    await product.deleteOne();

    res.status(200).json({
        message: "Product deleted successfully"
    });

} catch (error) {

    res.status(500).json({
        message: error.message
    });

}


};
