import  express  from "express";
import { protect } from "../middlewares/auth.middleware";
import { createProduct, getFlashDeals, getProductDetails, getProducts } from "../controllers/product.controller";
import multer from "multer";

const productRouter = express.Router();
export const upload = multer({storage : multer.memoryStorage()});


productRouter.get("/detials/:id", getProductDetails);
productRouter.get("/", getProducts);
productRouter.get("/flash-deals",getFlashDeals);
productRouter.post("/",protect, upload.single("image"),createProduct);
productRouter.delete("/:id",protect, productRouter)

export default productRouter;