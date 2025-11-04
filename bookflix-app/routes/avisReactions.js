const express = require("express");
const router = express.Router();
const controller = require("../controllers/AvisReactionController");
const auth = require("../middlewares/auth");

router.post("/:avisId", auth.required, controller.react);

module.exports = router;
