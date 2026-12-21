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
};





export async function getProducts(req:Request, res:Response) {

   try{
        const { category, minRange, maxRange, sort } = req.query;

        if (minRange !== undefined && maxRange !== undefined && Number(minRange) > Number(maxRange)) {
            return res.status(409).json({ error: "Min range is greater than Max range!" });
        }

        let sql = `SELECT * FROM products`;
        let conditions = [];
        let params = [];

        // Category filter
        if (category) {
            conditions.push("category = ?");
            params.push(category);
        }

        // Minimum price filter
        if (minRange) {
            conditions.push("price >= ?");
            params.push(Number(minRange));
        }

        // Maximum price filter
        if (maxRange) {
            conditions.push("price <= ?");
            params.push(Number(maxRange));
        }

        // Append WHERE conditions
        if (conditions.length > 0) {
            sql += ` WHERE ${conditions.join(" AND ")}`;
        }

        // Sorting
        const sortOptions = {
            price_asc: "price ASC",
            price_desc: "price DESC",
            name: "name ASC"
        };

        sql += ` ORDER BY ${sortOptions[sort] || "updatedAt DESC"}`;

        console.log(sql);
        console.log(params);

        // Execute query
        db.query(sql, params, function (err, result) {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database query failed"
                });
            }

            return res.status(200).json({
                success: true,
                products: result
            });
        });
   }catch(err){
    throw err;
   }
 
};





export const  getFlashDeals= async (req:Request, res:Response) => {

   try{
        const sql:string = "SELECT * FROM products WHERE id > 0 ORDER BY discount DESC LIMIT 15"

        db.query(sql, function(err, result){
            if(err){ 
                console.error(err)
                return res.status(500).json({error : "Internal server error!"});
            }
            
            res.status(200).json({products : result})

        })
   }
   catch(err){
    throw err;
   }
};





export async function getProductDetails(req:Request, res:Response) {
    try{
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
    }catch(err){
        throw err;
    }

};




