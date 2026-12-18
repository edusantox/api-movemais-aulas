export interface ExercicioDTO {
    id?: string;
    nome: string;
    grupoMuscular: string;
    descricao: string;
    nivelDificuldade: string;
}

export interface FiltroExercicioDTO {
    grupoMuscular?: string;
    nivelDificuldade?: string;
    descricao?: string;
    nome?: string;
}

export interface IExercicioRepository {
    listar(): Promise<ExercicioDTO[]>;
    buscarPorId(id: string): Promise<ExercicioDTO | null>;
    buscarPorFiltro(filtros: FiltroExercicioDTO): Promise<ExercicioDTO[]>;
    cadastrar(dados: ExercicioDTO): Promise<ExercicioDTO>;
    atualizar(id: string, dados: ExercicioDTO): Promise<ExercicioDTO | null>;
    atualizarParcial(id: string, dados: Partial<ExercicioDTO>): Promise<ExercicioDTO | null>;
    deletar(id: string): Promise<boolean>;
}
