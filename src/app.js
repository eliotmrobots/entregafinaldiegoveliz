import express from "express";
import productsRouter from "./routes/products.router.js";
import viewsRouter from "./routes/views.router.js";
import connectMongoDB from "./config/db.js";
import dotenv from "dotenv";
import cartRouter from "./routes/cart.router.js";
import { engine } from "express-handlebars";

//inicializamos variables de entorno 
dotenv.config();

const app = express();
// habilitamos para poder recibir json 
app.use(express.json());
app.use(express.static("./src/public"));

connectMongoDB();

const PORT = process.env.PORT ||8081
// configuracion de handlebars

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views" );


// endpoint
app.use("/api/products", productsRouter);
app.use("/api/carts", cartRouter );
app.use("/", viewsRouter );


app.listen(PORT, () => {
    console.log("servidor iniciado correctamente");
});