import { Router } from "express";

import LivroController from "../controllers/livroController.js";
import type { ILivroRepository } from "../repositories/ILivroRepository.js";
import { MongoLivroRepository } from "../repositories/MongoLivroRepository.js";
import { PostgresLivroRepository } from "../repositories/PostgresLivroRepository.js";

import { validarDados } from "../middlewares/dataValidator.js";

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

router.post("/livros", validarDados(criarLivroValidator), (req, res) => livroController.cadastrar(req, res));
router.put("/livros/:id", validarDados(criarLivroValidator), (req, res) => livroController.atualizar(req as any, res));
router.patch("/livros/:id", validarDados(atualizarLivroValidator), (req, res) => livroController.atualizarParcial(req as any, res));
router.delete("/livros/:id", (req, res) => livroController.deletar(req, res));

export default router;