import express from "express";
import Product from "../models/product.Model.js";


const productsRouter = express.Router();

productsRouter.get("/",  async(req, res)=> {
      try {
        const { limit = 10, page = 1, sort, query } = req.query;

        const parsedLimit = Number(limit) > 0 ? Number(limit) : 10;
        const parsedPage = Number(page) > 0 ? Number(page) : 1;

        const filter = {};
        if (query) {
          const normalizedQuery = String(query).trim().toLowerCase();

          if (normalizedQuery === "true" || normalizedQuery === "false") {
            filter.status = normalizedQuery === "true";
          } else {
            filter.category = normalizedQuery;
          }
        }

        const options = {
          limit: parsedLimit,
          page: parsedPage
        };

        if (sort === "asc" || sort === "desc") {
          options.sort = { price: sort === "asc" ? 1 : -1 };
        }

        const data = await Product.paginate(filter, options);
        res.status(200).json({
          status: "success",
          payload: data.docs,
          totalPages: data.totalPages,
          prevPage: data.prevPage,
          nextPage: data.nextPage,
          page: data.page
        });
      } catch (error) {
        res.status(500).json({ status: " error", message:"error al recuperar productos"});
      }
});

productsRouter.post("/", async(req, res) => {
  try {
    const productData = req.body;
    const newProduct = await Product.create(productData);

    res.status(201).json({status: "success", payload: newProduct});
  } catch (error) {
    res.status(500).json ({
      status: "error",
      message: "error al agregar un producto nuevo",
      error: error.message
    });
  }
});

productsRouter.put("/:pid", async(req, res) =>{
  try {
    const pid = req.params.pid;
    const updateData = req.body;

    const updateProduct = await Product.findByIdAndUpdate(pid, updateData,  {new: true, runValidators: true});
    if(!updateProduct) return res.status(404).json({status: "error", message: "producto no encontrado"});

    res.status(200).json({ status: "success", payload: updateProduct});
  } catch (error) {
     res.status(500).json ({status: "error", message: "error al editar un producto"});
     }
});

 productsRouter.delete("/:pid", async(req, res) => {
  try {
    const pid = req.params.pid;



      const deleteProduct = await Product.findByIdAndDelete(pid);
      if(!deleteProduct) return res.status(404).json({status: "error", message: "producto no encontrado"});


      res.status(200).json({status: "success", payload: deleteProduct});
  } catch (error) {
      res.status(500).json ({status: "error", message: "error al borrar el producto"});
  }
 });



export default productsRouter;