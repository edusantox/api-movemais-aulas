import express from "express";
import type { Request, Response } from "express";
import livroRoutes from "./routes/livroRoutes.js"
import { swaggerDocument } from "./docs/swagger.js";
import swaggerUi from "swagger-ui-express";
import authRoutes from "./routes/authRoutes.js";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.js";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandler.js";



const app = express();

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

//resgistrar as rotas de erros
app.use(notFoundHandler);
app.use(errorHandler);

export default app;