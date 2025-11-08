import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
const pool = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "senai",
    database: "biblio_file",
  });

  const app = express();
  app.use(express.json());
  app.use(cors());

  app.get("/", (req, res) => {
    res.send("Olá Mundo");
  })

  app.post("/usuarios", async (req,res) => {
    try {
        const {body} = req;
        const [results] = await pool.query(
            "INSERT INTO usuario (nome, email, senha) VALUES (?,?,?)",
            [body.nome, body.email, body.senha]
        );

        const [usuarioCriado] = await pool.query(
            "SELECT * FROM usuario WHERE id_user=?", 
            results.insertId
        );

        return res.status(201).json(usuarioCriado)
    } catch (error) {
        console.log(error)
    }
  })

  app.get("/usuarios/:id", async (req, res) => {
    try {
      const {id} = req.params;
      const [results] = await pool.query("SELECT usuario.nome, usuario.senha, usuario.email, (SELECT COUNT(livro.id_user)  FROM biblio_file.livro WHERE biblio_file.livro.id_user = usuario.id_user) AS qtd_livros, (SELECT AVG(livro.nota) FROM biblio_file.livro WHERE biblio_file.livro.id_user = usuario.id_user) AS media FROM usuario  WHERE id_user=?", id);
      res.send(results)
    } catch (error) {
      console.log(error)
    }
  })

  app.post("/leitura", async (req, res) => {
    try {
        const {body} = req;
        console.log(body);
        
        const [results] = await pool.query(
            "INSERT INTO livro (titulo, autor, genero, total_paginas, tempo_leitura, resenha, nota) VALUES (?, ?, ?, ?, ?, ?, ?)",
            [body.titulo, body.autor, body.generoLivro, body.totalPaginas, body.tempoLeitura, body.resenhaLivro, body.nota]
        );

        const [livroCriado] = await pool.query(
          "Select * from livro WHERE id_livro=?",
          results.insertId
        );

        return res.status(201).json(livroCriado);
        
    } catch (error) {
        console.log(error)
    }
  })

  app.get("/leitura", async (req, res) => {
    try {
      const [results] = await pool.query(`
        SELECT * FROM livro
        `);
        res.send(results)
    } catch (error) {
      console.log(error)
    }
  })




  
  app.listen(3000, () => {
    console.log(`Servidor rodando na porta: http://localhost:3000`)
  })