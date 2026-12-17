import mongoose, {Schema, Document, type InferSchemaType} from "mongoose";

const livroSchema = new Schema (
    {
        title: { type: String, required: true },
        author: { type: String, required: true },
        ano_pub: { type: Number, required: true },
        publisher: { type: String, required: true },
        genre: { type: String, required: true },
        pages: { type: Number, required: true },
        cover: { type: String, default: "https://placehold.co/300x450?text=No+Cover"},
    },
    { versionKey: false }
);

export type InterfaceLivro = InferSchemaType<typeof livroSchema>;

const Livro = mongoose.model("Livro", livroSchema);

export default Livro;
