import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";

declare global{
    namespace Express {
        interface Request{
            userId?: string;
        }
    }
}

export function authMiddleware(req: Request, res: Response, nest: NextFunction): void{
    const authHeader = req.headers.authorization;

    if(!authHeader) {
        res.status(401).json({
            message: "Token de autenticação não fornecido."
        });
        return;
    }
}