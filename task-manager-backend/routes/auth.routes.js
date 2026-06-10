import express from "express";

import { validate } from "../middleware/validate.middleware.js";

import { protect } from "../middleware/auth.middleware.js"; 

import {
    registerSchema,
    loginSchema,
} from "../validators/auth.validator.js";

import {
    registerUser,
    loginUser,
} from "../controllers/auth.controller.js";

const router = express.Router();

// reg user

router.post(
    "/register",
    validate(registerSchema),
    registerUser
);

router.get("/me", protect, (req, res) => {
    res.json(req.user);
});

// login user

router.post(
    "/login",
    validate(loginSchema),
    loginUser
);

export default router;

