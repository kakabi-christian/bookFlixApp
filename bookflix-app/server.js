const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();

const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"];

app.use("/uploads", express.static("uploads")); // Servir les fichiers statiques
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Non autorisé par CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.options("*", (req, res) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.sendStatus(200);
});
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

app.use("/api/oeuvres", require("./routes/oeuvres"));
app.use("/api/utilisateurs", require("./routes/utilisateurs"));
app.use("/api/avis", require("./routes/avis"));
app.use("/api/commentaires", require("./routes/commentaires"));
app.use("/api/commentaire-reactions", require("./routes/commentaireReactions"));
app.use("/api/avis-reactions", require("./routes/avisReactions"));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Erreur interne du serveur" });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route non trouvée" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));
