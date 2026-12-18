import type {Request, Response} from "express";
import type { InterfaceExercicio } from "../models/Exercicio.js";
import type { IExercicioRepository, FiltroExercicioDTO } from "../repositories/IExercicioRepository.js";

class MoveController {

    private exercicioRepository: IExercicioRepository;

    constructor(exercicioRepository: IExercicioRepository){
        this.exercicioRepository = exercicioRepository;
    }

    async listar (req: Request, res: Response) {
            try{
            const listaExercicios = await this.exercicioRepository.listar();
            res.status(200).json(listaExercicios);
        }catch (error){
            console.error("Erro ao listar exercícios:", error);
            res.status(500).json({ mensagem: "Erro ao buscar exercício." });
        }
    }

    async buscarPorId (req: Request<{ id: string }>, res: Response){
        try{
            const { id } = req.params;
            const exercicioEncontrado = await this.exercicioRepository.buscarPorId(id);

            if(!exercicioEncontrado) {
                res.status(404).json({mensagem: "Exercício não encontrado."});
                return;
            }

            res.status(200).json(exercicioEncontrado);
        }catch (error){
            res.status(500).json({mensagem: "Erro ao buscar exercício por ID."})
        }
    }

    async buscarPorFiltro (req: Request, res: Response) {
        try{
            const { grupoMuscular, nivelDificuldade, descricao, nome } = req.query;
            const filtro: FiltroExercicioDTO = {};

            if (grupoMuscular) filtro.grupoMuscular = String(grupoMuscular);
            if (nivelDificuldade) filtro.nivelDificuldade = String(nivelDificuldade);
            if (descricao) filtro.descricao = String(descricao);
            if (nome) filtro.nome = String(nome);

            const exerciciosFiltrados = await this.exercicioRepository.buscarPorFiltro(filtro);

            res.status(200).json(exerciciosFiltrados);

        }catch (error){
            res.status(500).json({mensagem: "Erro ao filtrar exercícios."})
        }
    }

    async cadastrar (req: Request<{},{},InterfaceExercicio>, res:Response) {
            try{
            const novoExercicio = await this.exercicioRepository.cadastrar(req.body);

            res.status(201).json({
                mensagem: "Exercício cadastrado com sucesso!",
                exercicio: novoExercicio
            });
        }catch (error){
            res.status(500).json({mensagem: "Erro ao cadastrar exercício."})
        }
    }

    async atualizar (req: Request<{id: string}, {}, InterfaceExercicio>, res: Response) {
        try{
                const { id } = req.params;
                const exercicioAtualizado = await this.exercicioRepository.atualizar(id, req.body);

                if(!exercicioAtualizado){
                    res.status(404).json({mensagem: "Exercício não encontrado!"});
                    return;
                }

                res.status(200).json({
                    mensagem: "Exercício atualizado com sucesso!",
                    exercicio: exercicioAtualizado
                });
            } catch (error){
                res.status(500).json({mensagem: "Erro ao atualizar exercício."})
        }
    }

    async atualizarParcial (req: Request<{id: string}, {}, InterfaceExercicio>, res: Response) {
            try{
                const { id } = req.params;

                const exercicioAtualizado = await this.exercicioRepository.atualizarParcial(id, req.body);

                if(!exercicioAtualizado){
                    res.status(404).json({mensagem: "Exercício não encontrado!"});
                    return;
                }

                res.status(200).json({
                    mensagem: "Exercício atualizado parcialmente com sucesso!",
                    exercicio: exercicioAtualizado,
                });
        }catch(error){
                res.status(500).json({mensagem: "Erro ao atualizar parcialmente o exercício."});
        }
    }

    async deletar (req: Request<{ id: string }>, res: Response) {
            try{
            const { id } = req.params;

            const exercicioDeletado = await this.exercicioRepository.deletar(id);


            if (!exercicioDeletado){
                res.status(404).json({mensagem: "Exercício não encontrado!"});
                return;
            }

            res.status(200).json({
                mensagem: "Exercício removido com sucesso!",
            });
        }catch (error){
            res.status(500).json({mensagem: "Erro ao remover exercício."});
        }
    }
};

export default MoveController;
