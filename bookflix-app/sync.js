const sequelize = require("./db/sequelize");
const Utilisateur = require("./models/Utilisateur");
const Oeuvre = require("./models/Oeuvre");
const Avis = require("./models/Avis");
const Commentaire = require("./models/Commentaire");
const AvisReaction = require("./models/AvisReaction");
const CommentaireReaction = require("./models/CommentaireReaction");

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connexion à la base de données réussie.");

    await sequelize.sync({ alter: true }); // Utilisez { force: true } pour recréer les tables
    console.log("Modèles synchronisés avec la base de données.");
  } catch (err) {
    console.error("Erreur l ors de la synchronisation :", err);
  } finally {
    await sequelize.close();
  }
})();
