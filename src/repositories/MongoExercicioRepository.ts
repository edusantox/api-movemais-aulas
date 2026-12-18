import Exercicio from "../models/Exercicio.js";
import type { IExercicioRepository, ExercicioDTO, FiltroExercicioDTO } from "./IExercicioRepository.js";

export class MongoExercicioRepository implements IExercicioRepository {

    async listar() {
        return await Exercicio.find({});
    }

    async buscarPorId(id: string){
        return await Exercicio.findById(id);
    }

    async buscarPorFiltro(filtros: FiltroExercicioDTO){
        const filtro: Record<string, string | RegExp> = {};

        if (filtros.grupoMuscular) filtro.grupoMuscular = filtros.grupoMuscular;
        if (filtros.nivelDificuldade) filtro.nivelDificuldade = filtros.nivelDificuldade;
        if (filtros.descricao) {
            filtro.descricao = new RegExp(filtros.descricao.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&"), "i");
        }
        if (filtros.nome) {
            filtro.nome = new RegExp(filtros.nome.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&"), "i");
        }
        return await Exercicio.find(filtro);
    }

    async cadastrar(dados:ExercicioDTO){
        return await Exercicio.create({
            nome: dados.nome,
            grupoMuscular: dados.grupoMuscular,
            descricao: dados.descricao,
            nivelDificuldade: dados.nivelDificuldade,
        });
    }

    async atualizar (id: string, dados:ExercicioDTO){
        return await Exercicio.findByIdAndUpdate(
            id,
            {$set: dados},
            {new: true}
        );
    }

    async atualizarParcial(id: string, dados: Partial<ExercicioDTO>){
        return await Exercicio.findByIdAndUpdate(
            id,
            {$set: dados},
            {new: true}
        )
    }

    async deletar (id: string){
        const exercicioDeletado = await Exercicio.findByIdAndDelete(id);
        return Boolean(exercicioDeletado);
    }



}
