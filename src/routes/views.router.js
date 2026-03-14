import express from "express";
import Product from "../models/product.Model.js";
import Cart from "../models/cart.model.js";


const viewsRouter = express.Router();

viewsRouter.get("/", async(req, res) => {
    try {
        const { limit = 8, page = 1 } = req.query;

        const data = await Product.paginate(
            {},
            { limit: Number(limit), page: Number(page), sort: { createdAt: -1 }, lean: true }
        );

        const products = data.docs;
        const links = [];

        for(let i = 1; i <= data.totalPages; i++){
            links.push({ text: i, link: `/?limit=${limit}&page=${i}`, active: i === Number(page) });
        }

        res.render("home", {
            products,
            links,
            title: "Productos",
            subtitle: "Catalogo paginado de productos disponibles"
        });
    } catch (error) {
        res.status(500).json({status: "error", message : "la pag no se renderizo correctamente"});
    }
});

viewsRouter.get("/carts", async(req, res) => {
    try {
        const { limit = 6, page = 1 } = req.query;

        const data = await Cart.paginate(
            {},
            {
                limit: Number(limit),
                page: Number(page),
                lean: true,
                sort: { createdAt: -1 },
                populate: "products.product"
            }
        );

        const carts = data.docs;
        const links = [];

        for(let i = 1; i <= data.totalPages; i++){
            links.push({ text: i, link: `/carts?limit=${limit}&page=${i}`, active: i === Number(page) });
        }

        res.render("carts", {
            carts,
            links,
            title: "Carritos",
            subtitle: "Vista paginada de carritos y sus productos"
        });

    } catch (error) {
         res.status(500).json({status: "error", message : "la pag de carritos no se renderizo correctamente"});
    }
});

export default viewsRouter;