const express = require("express");
const router = express.Router();
const controller = require("../controllers/avisController");
const auth = require("../middlewares/auth");

router.get("/", controller.getAll);
router.post("/oeuvre/:oeuvreId", auth.required, controller.create);
router.get("/oeuvre/:oeuvreId", controller.getByOeuvre);
router.get("/utilisateur", auth.required, controller.getByUtilisateur);
router.put("/:id", auth.required, controller.update); // Route pour mettre à jour un avis
router.delete("/:id", auth.required, controller.delete); // Route pour supprimer un avis

module.exports = router;
