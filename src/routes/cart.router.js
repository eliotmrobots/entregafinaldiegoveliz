import Cart from "../models/cart.model.js";
import express from "express";
import Product from "../models/product.Model.js";

const cartRouter = express.Router();

cartRouter.post("/", async(req, res) => {
    try {
        const cart = await Cart.create({});

        res.status(201).json({status: " success", payload: cart});
    } catch (error) {
        res.status(500).json({status:"error", message:"el carrito no se agrego correctamente"});
    }
});

cartRouter.post("/:cid/product/:pid", async(req, res) => {
    try {
        const {cid, pid} = req.params;
        const { quantity} = req.body; 

        // verificar que el producto exist
       const product = await Product.findById(pid);
       if(!product) return res.status(404).json({status: "error", message:"producto no econtrado"});

       // verificamos y optenemos carrito
        const cart = await Cart.findById(cid);
        if(!cart) return res.status(404).json({status: "error", message: " carrito no encontrado" });

        // verificar si el producto existe dentro del carrito

        const productIndex = cart.products.findIndex( (p)=> p.product == pid);
        if(productIndex !== -1){
            //incrementar la cantidad del producto del carrito
             cart.products[productIndex].quantity += quantity;
        }else{
            //si no existe en el carrito , lo agregamos como producto nuevo
            cart.products.push({ product: pid, quantity});
        }
        // guardamos los cambios
        const updatedCart = await cart.save();

        res.status(200).json({status: "success", payload: updatedCart});

    } catch (error) {
        res.status(500).json({status: " error", message:"error al agregar un producto al carrito"});
    }
});
// visibiliza los carritos creados 
cartRouter.get("/", async(req, res) => {
    try {
        const carts = await Cart.find();

        res.status(200).json({status: "success", payload: carts});
    } catch (error) {
         res.status(500).json({status:"error", message: "error no se encuentran los carritos"});
    }
});
//busca el carrito por id
cartRouter.get("/:cid", async(req, res) => {
    try {
        const cid = req.params.cid;

        const cart = await Cart.findById(cid).populate("products.product");
        if(!cart) return res.status(404).json({status: "error", message: "carrito no encontrado"});

        res.status(200).json({status: "success", payload: cart.products});
    } catch (error) {
        res.status(500).json({status:"error", message: "error al recuperar los productos dentro del carrito"});
    }
});
//borra el carrito
cartRouter.delete("/:cid", async(req, res) => {
    try {
        const cid = req.params.cid;
        
        const deleteCart = await Cart.findByIdAndDelete(cid);
        if(!deleteCart) return res.status(404).json({ status: "error", message: "no se encuentra el carrito"});

        res.status(200).json({status: "success", payload: deleteCart});
    } catch (error) {
        res.status(500).json({status: "error", message: "no se puedo borrar el carrito"});
    }
});
// borro un producto del carrito 

cartRouter.delete("/:cid/product/:pid", async(req, res) =>{
    try {
        const { cid, pid } = req.params;

        const cart = await Cart.findById(cid);
        if(!cart) return res.status(404).json({ status: "error", message: "no se encuentra el carrito"});

        const productIndex = cart.products.findIndex((item) => item.product.toString() === pid);
        if(productIndex === -1) {
            return res.status(404).json({ status: "error", message: "el producto no esta en el carrito"});
        }

        cart.products.splice(productIndex, 1);
        const updatedCart = await cart.save();

        res.status(200).json({status: "success", payload: updatedCart});
    } catch (error) {
        res.status(500).json({status : "error", message:"no se pudo borrar el producto"});
    }
});


export default cartRouter;