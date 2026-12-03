import jwt from "jsonwebtoken";
import { pool } from "../../config/db";
import bcrypt from "bcryptjs";
import config from "../../config";
import type { ESignup } from "./auth.interface";

const userSignUpDB = async (payload:ESignup) => {
    const {name,email, password,role} = payload;
    const emailChack = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
    );
    if(emailChack.rowCount !== 0){
        throw {statusCode: 409,message: "email already registered"
    };
    }
   
    const hashPassword = await bcrypt.hash(password,10)
    const result = await pool.query(`
        INSERT INTO users (name, email, password, role) 
        VALUES($1,$2,$3, COALESCE ($4, 'attendee')) RETURNING *
        `,[name,email, hashPassword,role]);

    // delete result.rows[0].password;
    return result;
}
const userLoginDB = async (payload: {email: string, password: string}) => {
    const {email, password} = payload;
    const user = await pool.query(`
        SELECT * FROM users
        WHERE email = $1;
        `,[email]);
    if(user.rowCount === 0){
        throw new Error("Invalid email or password!!");
    };
    const matchPassword = await bcrypt.compare(password, user.rows[0].password)
    if(!matchPassword){
        throw new Error("Invalid email or password!!");
    }
    delete user.rows[0].password;
    delete user.rows[0].created_at;
    delete user.rows[0].updated_at;
    const jwtPayload = {
        id: user.rows[0].id,
        role: user.rows[0].role
    }
    const token = jwt.sign(jwtPayload, config.connection_string, {expiresIn: '1d'})
    return {token, user:user.rows[0]}
}

export const authService = {
    userSignUpDB,
    userLoginDB
}