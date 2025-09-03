const express = require("express");
const router = express.Router();

//Rotas

router.get("/", async (req, res) => {
    res.render("base", {
        title: "Banco de Dados",
        view: "bd/show",
    })
});

module.exports = router;