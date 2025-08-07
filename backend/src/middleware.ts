import jwt, { JwtPayload } from "jsonwebtoken";
import { JWT_SECRET } from "./config";
import { NextFunction, Request, Response } from "express";


export const middleware = (req: Request, res: Response, next: NextFunction) => {
        
    const header=req.headers["auth"]
    const check= jwt.verify(header as string, JWT_SECRET)
    if(check){
        if (typeof check === "string") {
            res.status(403).json({
                message: "You are not logged in"
            })
            return;    
        }
        // @ts-ignore
        req.userId = (check as JwtPayload).id;
        next()
    } else{
        res.status(403).json({
            message: "user not logged in"
        })
    }

    
    
}

