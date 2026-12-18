import mongoose from "mongoose";

async function conectaNaDatabase(): Promise<typeof mongoose.connection>{

    const dbURI = process.env.MONGO_URL;

    if(!dbURI){
        throw new Error(
            "Variável não encontrada no arquivo .env",
        );
    }

    await mongoose.connect(dbURI, { dbName: "movemais" });

    return mongoose.connection;
}

export default conectaNaDatabase;
