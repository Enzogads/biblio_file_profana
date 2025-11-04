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
            "SELECT * FROM usuario WHERE id=?", 
            results.insertId
        )
    } catch (error) {
        console.log(error)
    }
  })

  app.post("/leitura", async (req, res) => {
    try {
        const {body} = req;
        const [results] = await pool.query(
            "INSERT INTO"
        )
    } catch (error) {
        
    }
  })

  
  app.listen(3000, () => {
    console.log(`Servidor rodando na porta: http://localhost:3000`)
  })