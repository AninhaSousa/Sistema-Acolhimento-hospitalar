const express = require("express");
const cors = require("cors");
const path = require("path");

const consultaRoutes =
require("./routes/consultaRoutes");

const app = express();

app.use(cors());
app.use(express.json());

/* SERVIR FRONTEND */
app.use(
    express.static(
        path.join(__dirname, "../frontend")
    )
);

/* ROTAS API */
app.use("/", consultaRoutes);

/* ABRIR INDEX */
app.get("/", (req,res)=>{
    res.sendFile(
        path.join(
            __dirname,
            "../frontend/index.html"
        )
    );
});

app.listen(3000, ()=>{
    console.log(
        "Servidor rodando em http://localhost:3000"
    );
});