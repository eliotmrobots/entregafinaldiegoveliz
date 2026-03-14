import mongoose from "mongoose";

const connectMongoDB = async() => {
    try {
        await mongoose.connect(process.env.URI_MONGODB);//ocultar informacion delicada de manera  segura .
        console.log("Conectado con MongoDB!");
    } catch (error) {
        console.log("error al conectar con MongoDB");
    }
};

export default connectMongoDB;