import Order from "../models/order_model.js";
import Cart from "../models/cart_model.js";


// PLACE ORDER
export const placeOrder = async (req, res) => {

    try {

        const cartItems = await Cart.find({
            user: req.user._id
        }).populate("product");

        if (cartItems.length === 0) {

            return res.status(400).json({
                message: "Cart is empty"
            });

        }

        const orderItems = cartItems.map(item => ({
            product: item.product._id,
            quantity: item.quantity,
        }));


        const totalPrice = cartItems.reduce(

            (total, item) =>
                total + item.product.price * item.quantity,

            0
        );


        const order = await Order.create({

            user: req.user._id,
            orderItems,
            totalPrice,

        });


        // CLEAR CART AFTER ORDER
        await Cart.deleteMany({
            user: req.user._id
        });


        res.status(201).json({

            message: "Order placed successfully",
            order,

        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};



// GET USER ORDERS
export const getMyOrders = async (req, res) => {

    try {

        const orders = await Order.find({

            user: req.user._id

        }).populate("orderItems.product");


        res.status(200).json(orders);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};