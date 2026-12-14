dotenv.config();
import express, { NextFunction, Request, Response, Router } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from "../src/routes/auth.routes"
import cookieParser from "cookie-parser"
import productRouter from './routes/product.routes';
import multer from 'multer';


const app = express();





app.use(cookieParser())
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173', // Replace with your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true // Include this only if sending cookies or Authorization headers
}))


app.use((err:Error, req:Request, res:Response, next:NextFunction)=>{
  if(err) return res.status(500).json({"error" :"Internal server error", "success": false})
});



app.use("/api/auth/", authRoutes);
app.use("/api/product/", productRouter);

app.get("/", function(req:Request, res:Response){
    res.send("Server is running")
})




export default app;