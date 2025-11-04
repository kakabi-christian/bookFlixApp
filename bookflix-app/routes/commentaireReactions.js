const express = require("express");
const router = express.Router();
const controller = require("../controllers/CommentaireReactionController");
const auth = require("../middlewares/auth");

router.post("/:commentaireId", auth.required, controller.react);

module.exports = router;
