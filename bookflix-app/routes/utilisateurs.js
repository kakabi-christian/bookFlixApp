const express = require("express");
const router = express.Router();
const controller = require("../controllers/utilisateurController");
const auth = require("../middlewares/auth");

router.get("/", auth.required, auth.hasRole("admin"), controller.getAll);

router.post("/register", controller.uploadMiddleware, controller.register);
router.get("/:id", auth.required, controller.getOne);
router.put(
  "/:id",
  auth.required,
  controller.uploadMiddleware,
  controller.update
);
router.delete("/:id", auth.required, auth.hasRole("admin"), controller.delete);
router.post("/login", controller.login);

module.exports = router;
