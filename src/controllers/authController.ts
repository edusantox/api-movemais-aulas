import "dotenv/config";
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { IUserRepository } from "../repositories/IUserRepository.js";

export class AuthController {
    private userRepository: IUserRepository;

    constructor(userRepository: IUserRepository){
        this.userRepository = userRepository;
    }

    register = async (req: Request, res: Response): Promise<Response> => {
        try{
            const { name, email, password } = req.body;

            if(!name || !email || !password){
                return res.status(400).json({
                    message: "Nome, email e senha são obrigatórios."
                });
            }
            if(password.length < 6){
                return res.status(400).json({
                    message: "A senha deve ter pelo menos 6 caracteres."
                })
            }

            const patternEmail = String(email).trim().toLowerCase();
            const userAlreadyExists = await this.userRepository.findByEmail(patternEmail);
            
            if(userAlreadyExists){
                return res.status(400).json({
                    message: "Usuário já cadastrado."
                });
            }

            const saltRounds = 10;
            const passwordHash = await bcrypt.hash(password, saltRounds);

            const createdUser = await this.userRepository.create({
                name: String(name).trim(),
                email: patternEmail,
                password: passwordHash,
            });

            return res.status(201).json({
                message: "Usuário cadastrado com sucesso.",
                user: {
                    id: createdUser.id,
                    name: createdUser.name,
                    email: createdUser.email,
                    createdAt: createdUser.createdAt
                }
            });

        }catch (error){
            console.error("Erro ao cadastrar usuário:", error);
            return res.status(500).json({
                message:"Erro interno ao cadastrar usuário."
            });
        }
    }

    login = async (req: Request, res: Response): Promise<Response> => {
        try{
            const { email, password } = req.body;

            if(!email || !password){
                return res.status(400).json({
                    message: "Email e senha são obrigatórios."
                });
            }

            const patternEmail = String(email).trim().toLowerCase();

            const user = await this.userRepository.findByEmail(patternEmail);

            if(!user){
                return res.status(401).json({
                    message:"Email ou senha inválidos."
                })
            }

            const isPasswordValid = await bcrypt.compare(
                String(password),
                user.password
            );

            if(!isPasswordValid){
                return res.status(401).json({
                    message: "Email ou senha inválidos."
                })
            }

            const jwtSecret = process.env.JWT_SECRET;

            if(!jwtSecret){
                console.error("JWT_SECRET não configurado.");
                return res.status(500).json({
                    message:"Erro de configuração interna do servidor."
                });
            }

            const token = jwt.sign(
                {
                    sub: user.id,
                    email: user.email,
                },

                jwtSecret, {
                    expiresIn:"15m",
                }
            );

            return res.status(200).json({
                message: "Login realizado com sucesso.",
                token,
                user:{
                    id: user.id,
                    name: user.name,
                    email: user.email
                },
            });

        }catch (error){
            console.error("Erro ao realizar login:", error);
            return res.status(500).json({
                message: "Erro interno ao realizar login."
            });
        }
    }
}