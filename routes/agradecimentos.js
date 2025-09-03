const express = require("express");
const router = express.Router();

// listar
router.get("/", async (req, res)=> {
    res.render("base", {
        title: "Lista Categorias",
        view: "agradecimentos/show",
    });
});


module.exports = router;
