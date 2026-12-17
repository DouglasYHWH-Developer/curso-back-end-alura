import {autor} from "../models/Autor.js";

class AutorController {
    static async listarAutor(req, res){
        try{
            const listaAutores = await autor.find({})
            res.status(200).json(listaAutores)
        }catch(erro){
            res.status(500).json({message: `${erro.message} - Falha na requisição`});
        }
    };

    static async listarAutorPorId(req, res){
        try{
            const id = req.params.id;
            const autorEncontrado = await autor.findById(id)
            res.status(200).json(autorEncontrado)
        }catch(erro){
            res.status(500).json({message: `${erro.message} - Falha na requisição do livro`});
        }
    };

    static async cadastrarAutor(req, res){
        try{
            const novoAutor = await autor.create(req.body);
            res.status(201).json({message: "Criado com sucesso", autor: novoAutor});
        }catch(erro){
            res.status(500).json({message: `${erro.message} - Falha ao cadastrar autor`});
        }
    };

    static async atualizarAutor(req, res){
        try{
            const id = req.params.id;
            await autor.findByIdAndUpdate(id, req.body)
            res.status(200).json({message: "autor atualizado"})
        }catch(erro){
            res.status(500).json({message: `${erro.message} - Falha na requisição do autor`});
        }
    };

    static async apagarAutor(req, res){
            try{
                const id = req.params.id;
                await autor.findByIdAndDelete(id)
                res.status(200).json({message: "autor apagado"})
            }catch(erro){
                res.status(500).json({message: `${erro.message} - Falha na requisição do autor`});
            }
        };

}

export default AutorController;