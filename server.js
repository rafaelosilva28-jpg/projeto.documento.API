//const express = require("express") commonJS
import express from "express"; // module
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.js";
import usuariosRoute from "./routes/usuario.route.js"

const app = express();
const PORT = 3000;

app.use(express.json());

/**
 * @swagger
 * /:
 *  get:
 *      summary: Rota inicial da API
 *      tags: [Inicial]
 *      responses:
 *          200:
 *              desciption: API funcionando
*/


app.get("/",(req, res)=> {
    res.status(200).json({
        msg: "API funcionando"
    });

});
app.use("/usuarios", usuariosRoute)

    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
    console.log(`http://localhost:${PORT}/api-docs`);
});