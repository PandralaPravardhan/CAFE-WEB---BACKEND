import express from "express";

import {
    signup,
    login
} from "../controllers/user_controller.js";
import protect from "../middleware/authmiddleware.js";

const router = express.Router();

router.post("/signup", signup);

router.post("/login", login);

router.get("/profile", protect, (req, res) => {

    res.json({
        message: "Welcome to protected profile route",
        user: req.user
    });

});

export default router;