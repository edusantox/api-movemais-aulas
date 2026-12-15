import express from "express";
import type { Request, Response } from "express";
import livroRoutes from "./routes/livroRoutes.js"
import { swaggerDocument } from "./docs/swagger.js";
import swaggerUi from "swagger-ui-express";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
import helmet from "helmet";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.js";

const app = express();

//PROTEÇÃO DO CABEÇALHO HHTP NA CAMADA DE ENTRADA
app.use(helmet());

//CORS: LIBERAÇÃO CONTROLADA DE CONSUMO EXTREMO
const allowedOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(",").map(origin) => origin.trim(): "*";

app.use(
    cors({
        origins: allowedOrigins,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Author];

            
    })
)

app.use(express.json());
app.set("json spaces", 2);

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/", (req: Request, res: Response) => {
    res.status(200).send("BookStore - Smart Library");
});

app.use(livroRoutes);
app.use(authRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;