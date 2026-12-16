import { Request, Response } from "express";
import db from "../db/db";
import { uploadImage } from "../services/imageUpload.service";
import { QueryError, QueryResult } from "mysql2";

export async function createProduct(req:Request, res:Response){
    
   try{
        
        let {name,category,price,orignalPrice,unit,stock,description,isOrganic} = req.body;
        
        let organic:boolean = isOrganic == "undefined" ? false : true;

        if(!name  || !category  || !price  || !orignalPrice  || !unit  || !stock   || !description  || !organic) return res.status(409).json({message :"Missing input fields!"});


        const result = await uploadImage(req.file?.buffer,name);

        const discountAmt = orignalPrice - price;
        const discountRate = discountAmt/orignalPrice * 100;

        const sql = "INSERT INTO products (name,category,price,orignalPrice,unit,stock,image,description,organic,discount) VALUES (?,?,?,?,?,?,?,?,?,?)";

        db.query(sql , [name,category,price,orignalPrice,unit,stock,result.url,description,organic,Math.round(discountRate)], (err, result)=>{
             if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({ message: "That product already exists." });
                }

                console.error("Failed to create product:", err);
                return res.status(500).json({ message: "Failed to create product." });
            }

            res.status(201).json({message :"Product Created!"});
        });   
   }catch(err){
    throw err;
   }
}

export async function getProducts(req:Request, res:Response) {
    
    const sql = "SELECT * FROM products ORDER BY updatedAt DESC"

    db.query(sql, function(err, result){
        if(err) throw err;

        return res.status(200).json({
            "success" : true,
            "products" : result
        })
    });

};

export async function getProductDetails(req:Request, res:Response) {
    const {id} = req.params;

    const sql = "SELECT * FROM products WHERE id = ?"

    db.query(sql,[id], function(err, result:any){
        if(err){
            console.error(err);
            return res.status(404).json({error : "Product not found"})
        }
        
        const [product] = result;
        return res.status(200).json({success: true,product : product})
    });

};




