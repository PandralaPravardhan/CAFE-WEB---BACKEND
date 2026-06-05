import Cart from "../models/cart_model.js";


// ADD TO CART
export const addToCart = async (req, res) => {

    try {

        const {
            product,
            quantity
        } = req.body;

        const cartItem = await Cart.create({

            user: req.user._id,
            product,
            quantity,

        });

        res.status(201).json({

            message: "Item added to cart",
            cartItem,

        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};


// GET USER CART
export const getCart = async (req, res) => {

    try {

        const cartItems = await Cart.find({
            user: req.user._id
        }).populate("product");

        res.status(200).json(cartItems);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};
// REMOVE CART ITEM
export const removeCartItem = async (req, res) => {

    try {

        const cartItem = await Cart.findById(req.params.id);

        if (!cartItem) {

            return res.status(404).json({
                message: "Cart item not found"
            });

        }

        await cartItem.deleteOne();

        res.status(200).json({
            message: "Item removed from cart"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};