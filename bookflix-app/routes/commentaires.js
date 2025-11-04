const express = require("express");
const router = express.Router();
const controller = require("../controllers/commentaireController");
const auth = require("../middlewares/auth");

router.get("/avis/:avisId", controller.getAllByAvis);
router.post("/avis/:avisId", auth.required, controller.create);
router.delete("/:id", auth.required, controller.delete);

module.exports = router;
