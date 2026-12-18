import mongoose, { Schema, type InferSchemaType } from "mongoose";

const exercicioSchema = new Schema(
    {
        nome: { type: String, required: true },
        grupoMuscular: { type: String, required: true },
        descricao: { type: String, required: true },
        nivelDificuldade: { type: String, required: true },
    },
    { versionKey: false }
);

export type InterfaceExercicio = InferSchemaType<typeof exercicioSchema>;

const Exercicio = mongoose.model("Exercicio", exercicioSchema);

export default Exercicio;
