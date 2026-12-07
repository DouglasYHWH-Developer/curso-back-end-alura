import mongoose from "mongoose";

async function conectaNaDatabase(){
    mongoose.connect("mongodb+srv://ndouglasuzumaki_db_user:lTZCbOY9ybxgt74b@cluster0.egenbef.mongodb.net/livraria");
    return mongoose.connection;
} 

export default conectaNaDatabase;

