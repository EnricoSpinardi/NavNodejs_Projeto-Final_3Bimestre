const express = require("express");
const path = require("path");
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

const indexRouter = require("./routes/index"); 
app.use("/", indexRouter);

const categoriaPW = require("./routes/pw");
app.use("/pw", categoriaPW);

const categoriaEquipe = require("./routes/equipe");
app.use("/equipe", categoriaEquipe);


const categoriaCursos = require("./routes/cursos");
app.use("/cursos", categoriaCursos);

const categoriaAlunos = require("./routes/alunos");
app.use("/alunos", categoriaAlunos);

const categoriaBD = require("./routes/bd");
app.use("/bd", categoriaBD);

const categoriaAgradecimentos = require("./routes/agradecimentos");
app.use("/agradecimentos", categoriaAgradecimentos);

const categoriaSobreEtec = require("./routes/sobreEtec");
app.use("/sobreEtec", categoriaSobreEtec);

// Iniciar o servidor e sincronizar com o banco de dados
app.listen(3000, () => {
console.log("Servidor em execução na porta 3000");
});
