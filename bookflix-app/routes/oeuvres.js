const express = require("express");
const router = express.Router();
const controller = require("../controllers/oeuvreController");
const auth = require("../middlewares/auth");

router.get("/", controller.getAll);
router.get("/:id", controller.getOne);
router.post("/", auth.required, controller.uploadMiddleware, controller.create); // Ajout du middleware pour l'upload
router.put(
  "/:id",
  auth.required,
  controller.uploadMiddleware,
  controller.update
); // Ajout du middleware pour l'upload
router.delete("/:id", auth.required, controller.delete);

module.exports = router;
