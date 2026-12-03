import express from "express";
import router from "./router";
import db from "./config/db";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
//Conectar base de datos y crear funcion asyncrona
//Ruta del swaggerr http://localhost:4002/api-docs/
//ruta del json swagger http://localhost:4002/swagger.json

async function conectDb() {
    try {
        await db.authenticate();
        db.sync();
        console.log("Conexion a base de daatos exitosa");

    } catch (error) {
        console.log(error);
        console.log("Se registro un error en la conexion")
    }
}
conectDb()

const server = express();
server.use(express.json());
server.use("/api", router);
server.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
server.get("/swagger.json", (req, res) => {
    res.json(swaggerSpec);
});


export default server;
