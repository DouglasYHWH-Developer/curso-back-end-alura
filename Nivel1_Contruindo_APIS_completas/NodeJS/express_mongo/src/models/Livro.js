import mongoose from "mongoose";
import { autorSchema } from "./Autor.js";

// criação de schema
// Um Schema no Mongoose é o molde (planta arquitetural) que define a estrutura, 
// os tipos de dados e as regras de validação dos documentos que serão salvos 
// em uma coleção do MongoDB.
const livroSchema = new mongoose.Schema({
    id: {type: mongoose.Schema.Types.ObjectId},
    titulo: {type: String, required: true},
    editora: {type: String},
    preco: {type: Number},
    paginas: {type: Number},
    autor: autorSchema
}, {versionKey: false});


// Modelo é um obejto que representa uma coleção na base de dados
const livro = mongoose.model("livros", livroSchema);

export default livro;