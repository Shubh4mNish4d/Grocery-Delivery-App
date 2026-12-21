import { Request,Response } from "express";
import db from "../db/db";
import bcrypt from "bcrypt";
import jwt, { JwtPayload }  from "jsonwebtoken";
import { QueryResult, ResultSetHeader } from "mysql2";
import crypto from "crypto"
import { tokenInterface, userInterface } from "../types/types";


const cookieOption = {
    httpOnly:true,
    secure:true,
    maxAge : 30*24*60*60
};

export async function login (req:Request, res:Response){
    const {email, password} = req.body;

    if(!email || !password) return res.status(400).json({error : "Missing input fields!"});

    const sql = `select id, email, adresses, name, password from users where email = ?` 

    db.query(sql, [email], async function(err, result){

        if(err) throw err;
        const [user]:any = result;

        if(!user) return res.status(404).json({error:"User not found!"});

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch) return res.status(401).json({error:"Incorrect password!"});

        const refreshToken = jwt.sign({id : user.id, email: user.email}, process.env.JWT_SECRET_KEY as string, {
            expiresIn:"30d"
        });

        const refreshTokenHash =crypto.createHash("sha256").update(refreshToken).digest("hex")

        const createSessionSql = "insert into sessions (userId, refreshTokenHash, ip, userAgent) values (?, ?, ? ,?)"

        db.query(createSessionSql, [user.id, refreshTokenHash, req.ip, req.headers["user-agent"] ], function(err, result){
            if(err) throw err;
            
            
            const accessToken = jwt.sign({id : user.id}, process.env.JWT_SECRET_KEY as string, {
                expiresIn:"10m"
            });

            res.cookie("refreshToken", refreshToken, cookieOption);

            return res.status(200).json({
                "success":true,
                "message" : 
                "Login successfully.",
                "user":
                    {name :user.name,
                    address : user.address || null,
                    email:user.email},
                    accessToken
            });
        });    
    });

};

export async function register(req:Request, res:Response){
   try{
        const {name, email, password} = req.body;

        if(!name ||  !email || !password) return res.status(400).json({"error" :"Missing input fields"});

        const sql = `SELECT email FROM users WHERE email = ?`

        db.query(sql , [email], async function(err, result:any){
            if(err) throw err;

            if(result.length > 0) return res.status(409).json({"error" : "Email already registerd!"});

            const hashed = await bcrypt.hash(password, 10);

            db.query("INSERT INTO users (name, email, password) VALUES (?,?,?)",[name, email, hashed], async function (err, result:ResultSetHeader) {

                if(err) throw err;

                const userId =  result.insertId;

                db.query("SELECT email, id, name, adresses FROM users WHERE id = ?",[userId],async function(err,selectResult:any){
                    if(err) throw err;

                    const user = selectResult[0];
                   
                    const refreshToken = jwt.sign({id : user.id}, process.env.JWT_SECRET_KEY as string, {
                        expiresIn:"30d"
                    });

                    const refreshTokenHash =crypto.createHash("sha256").update(refreshToken).digest("hex")

                    const createSessionSql = "insert into sessions (userId, refreshTokenHash, ip, userAgent) values (?, ?, ? ,?)"

                    db.query(createSessionSql, [user.id,refreshTokenHash, req.ip, req.headers["user-agent"] ], function(err){

                        if(err) throw err;
                        
                        const accessToken = jwt.sign({id : user.id}, process.env.JWT_SECRET_KEY as string, {
                            expiresIn:"10m"
                        });

                        res.cookie("refreshToken", refreshToken, cookieOption);

                        return res.status(200).json({
                            "success":true,
                            "message" : 
                            "Login successfully",
                            "user":
                                {name :user.name,
                                address : user.address || null,
                                email:user.email},
                                accessToken
                        });
                    });    
                }) 
                
            });
        });
    }
    catch(err){
        console.log(err)
        res.status(500).json({"error" : "Internal server error!"})
    }
};

export async function getMe(req:Request, res:Response){
    try{
        const sql = "SELECT * FROM users where id = ?"

        db.query(sql, [req.user?.id], function(err, result){
            if(err) throw err;

            const [user]:any = result;

            if(!user) return res.status(404).json({"error" :"User not found!"});
            
            return res.status(200).json({
                "success":true,
                user:{
                    name:user.name,
                    id:user.id,
                    email:user.email,
                    adresses:user.address || null
                }
            });
        });

    }catch(err){
        console.log(err)
        throw err;
    }
};

export async function logout(req:Request, res:Response){

    const refreshToken = req.cookies.refreshToken;

    if(!refreshToken) return res.status(401).json({"error":"Refresh token not found!"});

    const refreshTokenHash =crypto.createHash("sha256").update(refreshToken).digest("hex")

    const sql = "SELECT * FROM sessions WHERE refreshTokenHash = ?"

    db.query(sql, [refreshTokenHash], function(err, result:any){

        if(err) throw err;

        const [session] = result;

        if(!session) return res.status(401).json({"error" : "Session not found!"});

        db.query("UPDATE sessions SET revoked = ? WHERE id = ? AND revoked = ?", [true,session.id, false], function(err, result){
            if(err) throw err;

            res.clearCookie("refreshToken",cookieOption);

            return res.status(200).json({
                "success":true,
                "message":"Logout successfully",
            });
        });
    });
    
};

export async function rotateToken(req:Request, res:Response){

    try{

        const refreshToken = req.cookies.refreshToken;
 
        if(!refreshToken) return res.status(401).json("Refresh token not found");
        
        const decoded:any = jwt.verify(refreshToken, process.env.JWT_SECRET_KEY as string);
        
        if(!decoded) return res.status(401).json({"error" : "Invailid refresh token"})

        const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

        const sql = "SELECT * FROM sessions WHERE refreshTokenHash = ? AND revoked = ?"

        db.query(sql, [refreshTokenHash, false], function(err, result:any){
            if(err) throw err;

            const [session] = result;

            if(!session) return res.status(401).json({"error" : "Invailid refresh token!"});

            const newAccessToken = jwt.sign({id:decoded.id,email:decoded.email }, process.env.JWT_SECRET_KEY as string,{expiresIn:"10m"});

            const newRefreshToken = jwt.sign({id:decoded.id}, process.env.JWT_SECRET_KEY as string, {"expiresIn" : "30d"});

            const newRefreshTokenHash = crypto.createHash("sha256").update(newRefreshToken).digest("hex");

            const updateSql =  "UPDATE sessions SET refreshTokenHash = ? WHERE id = ?"

            db.query(updateSql , [newRefreshTokenHash, session.id], function(err, result){
                if(err) throw err;
                
                res.cookie("refreshToken", newRefreshToken, cookieOption);

                return res.status(200).json({
                    message:"Access token refreshed successfully",
                    accessToken:newAccessToken
                });
            });  
        });
    }
    catch(err){
        console.log(err)
        res.status(500).json({"error" : "Server error"})
    }
};



