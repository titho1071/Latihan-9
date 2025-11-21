import express from "express";
import { 
    getAllProduct,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from "../controllers/product.controller.js";

import { authBearer } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Endpoint tanpa proteksi
router.get("/", getAllProduct);
router.get("/:id", getProductById);

// Endpoint dengan proteksi
router.post("/", authBearer, createProduct);
router.put("/:id", authBearer, updateProduct);
router.delete("/:id", authBearer, deleteProduct);

export default router;
