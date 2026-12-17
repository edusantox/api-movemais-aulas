import { Router } from "express";

import LivroController from "../controllers/livroController.js";
import type { ILivroRepository } from "../repositories/ILivroRepository.js";
import { MongoLivroRepository } from "../repositories/MongoLivroRepository.js";
import { PostgresLivroRepository } from "../repositories/PostgresLivroRepository.js";

import { validarDados } from "../middlewares/dataValidator.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

import { criarLivroValidator, atualizarLivroValidator } from "../validators/livroValidator.js";


const router = Router();

const livroRepository:ILivroRepository =
    process.env.DB_TYPE === "postgres"
    ? new PostgresLivroRepository()
    : new MongoLivroRepository;

const livroController = new LivroController(livroRepository);

router.get("/livros", (req, res) => livroController.listar(req,res));
router.get("/livros/busca", (req, res) => livroController.buscarPorFiltro(req, res));

router.get("/livros/:id", (req, res) => livroController.buscarPorId(req, res));

router.post("/livros", authMiddleware, validarDados(criarLivroValidator), (req, res) => livroController.cadastrar(req, res));
router.put("/livros/:id", authMiddleware, validarDados(criarLivroValidator), (req, res) => livroController.atualizar(req as any, res));
router.patch("/livros/:id", authMiddleware, validarDados(atualizarLivroValidator), (req, res) => livroController.atualizarParcial(req as any, res));
router.delete("/livros/:id", authMiddleware, (req, res) => livroController.deletar(req as any, res));

export default router;