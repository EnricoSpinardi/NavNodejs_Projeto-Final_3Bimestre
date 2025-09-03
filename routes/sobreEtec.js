const express = require("express");
const router = express.Router();

// listar
router.get("/", async (req, res)=> {
    res.render("base", {
        title: "Listar Usuarios",
        view: "sobreEtec/show",
    });
});


module.exports = router;
