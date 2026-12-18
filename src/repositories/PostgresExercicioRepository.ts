import prisma from "../config/dbConnectPostgres.js";
import type {
    IExercicioRepository,
    ExercicioDTO,
    FiltroExercicioDTO,
} from "./IExercicioRepository.js";

interface ExercicioUpdateInput {
    nome?: string;
    descricao?: string;
    grupoMuscular?: string;
    nivelDificuldade?: string;
}

function isRecordNotFoundError(error: unknown): boolean {
    return (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        (error as { code?: string }).code === "P2025"
    );
}

export class PostgresExercicioRepository implements IExercicioRepository {
    async listar(): Promise<ExercicioDTO[]> {
        return await prisma.exercicio.findMany();
    }

    async buscarPorId(id: string): Promise<ExercicioDTO | null> {
        return await prisma.exercicio.findUnique({
            where: { id },
        });
    }

    async buscarPorFiltro(filtros: FiltroExercicioDTO): Promise<ExercicioDTO[]> {
        const where: {
            grupoMuscular?: string;
            nivelDificuldade?: string;
            descricao?: { contains: string; mode: "insensitive" };
            nome?: { contains: string; mode: "insensitive" };
        } = {};

        if (filtros.grupoMuscular) {
            where.grupoMuscular = filtros.grupoMuscular;
        }

        if (filtros.nivelDificuldade) {
            where.nivelDificuldade = filtros.nivelDificuldade;
        }

        if (filtros.descricao) {
            where.descricao = {
                contains: filtros.descricao.replace(/[\\%_]/g, "\\$&"),
                mode: "insensitive",
            };
        }

        if (filtros.nome) {
            where.nome = {
                contains: filtros.nome.replace(/[\\%_]/g, "\\$&"),
                mode: "insensitive",
            };
        }

        return await prisma.exercicio.findMany({ where });
    }

    async cadastrar(dados: ExercicioDTO): Promise<ExercicioDTO> {
        return await prisma.exercicio.create({
            data: {
                nome: dados.nome,
                descricao: dados.descricao,
                grupoMuscular: dados.grupoMuscular,
                nivelDificuldade: dados.nivelDificuldade,
            },
        });
    }

    async atualizar(id: string, dados: ExercicioDTO): Promise<ExercicioDTO | null> {
        try {
            return await prisma.exercicio.update({
                where: { id },
                data: {
                    nome: dados.nome,
                    descricao: dados.descricao,
                    grupoMuscular: dados.grupoMuscular,
                    nivelDificuldade: dados.nivelDificuldade,
                },
            });
        } catch (error) {
            if (isRecordNotFoundError(error)) {
                return null;
            }
            throw error;
        }
    }

    async atualizarParcial(id: string, dados: Partial<ExercicioDTO>): Promise<ExercicioDTO | null> {
        const data: ExercicioUpdateInput = {};

        if (dados.nome !== undefined) data.nome = dados.nome;
        if (dados.descricao !== undefined) data.descricao = dados.descricao;
        if (dados.grupoMuscular !== undefined) data.grupoMuscular = dados.grupoMuscular;
        if (dados.nivelDificuldade !== undefined) data.nivelDificuldade = dados.nivelDificuldade;

        try {
            return await prisma.exercicio.update({
                where: { id },
                data,
            });
        } catch (error) {
            if (isRecordNotFoundError(error)) {
                return null;
            }
            throw error;
        }
    }

    async deletar(id: string): Promise<boolean> {
        try {
            await prisma.exercicio.delete({
                where: { id },
            });
            return true;
        } catch (error) {
            if (isRecordNotFoundError(error)) {
                return false;
            }
            throw error;
        }
    }
}
