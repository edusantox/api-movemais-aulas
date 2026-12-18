import { Router } from "express";

import MoveController from "../controllers/moveController.js";
import type { IExercicioRepository } from "../repositories/IExercicioRepository.js";
import { MongoExercicioRepository } from "../repositories/MongoExercicioRepository.js";
import { PostgresExercicioRepository } from "../repositories/PostgresExercicioRepository.js";

import { validarDados } from "../middlewares/dataValidator.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

import { criarExercicioValidator, atualizarExercicioValidator } from "../validators/exercicioValidator.js";


const router = Router();

const exercicioRepository:IExercicioRepository =
    process.env.DB_TYPE === "postgres"
    ? new PostgresExercicioRepository()
    : new MongoExercicioRepository;

const moveController = new MoveController(exercicioRepository);

router.get("/exercicios", (req, res) => moveController.listar(req,res));
router.get("/exercicios/busca", (req, res) => moveController.buscarPorFiltro(req, res));

router.get("/exercicios/:id", (req, res) => moveController.buscarPorId(req, res));

router.post("/exercicios", authMiddleware, validarDados(criarExercicioValidator), (req, res) => moveController.cadastrar(req, res));
router.put("/exercicios/:id", authMiddleware, validarDados(criarExercicioValidator), (req, res) => moveController.atualizar(req as any, res));
router.patch("/exercicios/:id", authMiddleware, validarDados(atualizarExercicioValidator), (req, res) => moveController.atualizarParcial(req as any, res));
router.delete("/exercicios/:id", authMiddleware, (req, res) => moveController.deletar(req as any, res));

export default router;
