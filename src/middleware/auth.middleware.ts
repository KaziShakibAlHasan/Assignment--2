import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../config/db";
import type { Role } from "../types";
const auth = (...roles: Role[]) => {
   return async (req:Request, res:Response, next: NextFunction) => {
    const token = req.headers.authorization;
    console.log("token", token);
     if(!token){
        res.status(401).json({
            status: false,
            message: 'Unauthorize Access!!'
        })
    }
    const decoded = jwt.verify(token as string, config.connection_string) as JwtPayload;
  
    const user = await pool.query(`
         SELECT * FROM users WHERE  id= $1
        `,[decoded.id]);
      console.log("user", user);
     if(user.rowCount === 0){
        res.status(400).json({
            status: false,
            message: 'user not found!!'
        })
     }
     if(roles.length && !roles.includes(user.rows[0].role)){
        res.status(400).json({
      success: false,
      message: "Unothorize user"
    })
     }
     req.user = decoded;
     next()
    
   }
}

export default auth;


