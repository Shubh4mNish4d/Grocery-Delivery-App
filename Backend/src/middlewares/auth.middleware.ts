import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { tokenInterface } from "../types/types";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number,
        email : string,
      };
    }
  }
}


 export async function protect(req:Request, res:Response, next:NextFunction){

  try{

    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {

        return res.status(401).json({
            error: "Unauthorized! please login-in.",
            "success":false
        });
    }

    const token = authHeader.split(" ")[1];

    const decoded:any = jwt.verify(token, process.env.JWT_SECRET_KEY as string);
    
    req.user = {id :decoded.id, "email": decoded.email};
    
    next();
  }
  catch(err){
    console.log(err)
    throw err;
  }
}