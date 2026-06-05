import express from "express";

import {
addProduct,
getProducts,
deleteProduct
} from "../controllers/product_controller.js";

const router = express.Router();

// ADD PRODUCT
router.post("/add", addProduct);

// GET PRODUCTS
router.get("/", getProducts);

// DELETE PRODUCT
router.delete("/:id", deleteProduct);

export default router;
