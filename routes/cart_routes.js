import express from "express";

import {
    addToCart,
    getCart,
    removeCartItem
} from "../controllers/cart_controller.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();


// ADD TO CART
router.post("/add", protect, addToCart);


// GET USER CART
router.get("/", protect, getCart);


// REMOVE CART ITEM
router.delete("/:id", protect, removeCartItem);


export default router;