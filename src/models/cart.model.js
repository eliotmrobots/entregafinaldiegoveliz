import mongoose from "mongoose";
import  paginate  from "mongoose-paginate-v2";


const cartSchema = new mongoose.Schema({
    products: {
        type: [{
            product: {type: mongoose.Schema.Types.ObjectId, ref: "product"},
            quantity:{type:Number},
        }],
            default:[]
    }
}, {timestamps:true});

cartSchema.plugin(paginate);

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;