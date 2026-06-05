import express from "express";

import {
    placeOrder,
    getMyOrders
} from "../controllers/order_controller.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();


// PLACE ORDER
router.post("/place", protect, placeOrder);


// GET MY ORDERS
router.get("/myorders", protect, getMyOrders);


export default router;