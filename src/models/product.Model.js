import mongoose from "mongoose";
import  paginate  from "mongoose-paginate-v2";


const productSchena = new mongoose.Schema({
    title:{
        type: String,
        required:true,
        trim:true,
        minLength:5,
        maxLength:100
    },
    description:{
        type:String,
        required:true,
        minLength:10,
        maxLength:500
    },
    code:{
        type:String,
        required:true,
        trim:true,
        uppercase:true
    },
    price:{
        type:Number,
        required:true,
        min:0
    },
    stock:{
        type:Number,
        required:true,
        min:0
    },
    status:{
        type: Boolean,
        default: true
    },
    category:{
        type:String,
        required:true,
        enum:["auriculares", "teclado", "mouse", "monitor", "pendrive"]
    },
    thumbnail:{
        type:String,
        trim:true,
        default:"product.jpg"
    }
}, { timestamps: true });

  productSchena.plugin(paginate);

//indexacion/ optimizaciones de consultas 
// indice del tipo unico de title
productSchena.index({title:1}, {unique: true });
// indice de busqueda por texto para campo description
productSchena.index({description: "text"});
// indice de tipo unico para el campo code
productSchena.index({code:1}, {unique:true});
// indice para filtrar/ordenar el campo de price
productSchena.index({price:1});
//indice para filtrar ordenar el campo category
productSchena.index({category:1});
// indice compuesto
productSchena.index({category:1, price:1});


const Product = mongoose.model("product", productSchena);

export default Product;