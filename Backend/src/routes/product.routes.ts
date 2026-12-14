import  express  from "express";
import { protect } from "../middlewares/auth.middleware";
import { createProduct, getProductDetails, getProducts } from "../controllers/product.controller";
import multer from "multer";

const productRouter = express.Router();
export const upload = multer({storage : multer.memoryStorage()});


productRouter.post("/", upload.single("image"),createProduct);
productRouter.get("/:id",protect, getProductDetails);
productRouter.get("/", getProducts);
productRouter.delete("/:id", productRouter)

export default productRouter;