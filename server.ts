import "dotenv/config";
import app from "./src/app.js";
import conectaNaDatabase from "./src/config/dbConnectMongo.js";
import prisma from "./src/config/dbConnectPostgres.js";

const porta = process.env.PORT || 3000;
const dbType = (process.env.DB_TYPE || "mongo").toLowerCase();

async function inicializarServidor(){

      try{
        if(dbType === "postgres"){
          await prisma.$connect();
          console.log("Conexão com o PostgreSQL realizado com sucesso!");
        }else{
          const conexao = await conectaNaDatabase();

          console.log("Conexão com o MongoDB realizada com sucesso!");

          conexao.on("error", (erro) => {
            console.error("Erro ao conectar com o MongoDB:", erro);
          });
        }

        app.listen(porta, () => {
        console.log(`Servidor em execução na porta ${porta} utilizando [${dbType.toUpperCase()}]...`);
        });
        

    } catch (erro) {
      console.error("Falha ao inicializar o servidor ou banco de dados:", erro);
      process.exit(1);
    }

}

inicializarServidor();