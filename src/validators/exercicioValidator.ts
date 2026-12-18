import { z } from "zod";

export const criarExercicioValidator = z.object({
    nome: z.string().min(3, "O nome deve ter pelo menos 3 caracteres."),
    grupoMuscular: z.string().min(2, "O grupo muscular deve ter pelo menos 2 caracteres."),
    descricao: z.string().min(3, "A descrição deve ter pelo menos 3 caracteres."),
    nivelDificuldade: z.string().min(3, "O nível de dificuldade deve ter pelo menos 3 caracteres."),
});

export const atualizarExercicioValidator = criarExercicioValidator.partial();
