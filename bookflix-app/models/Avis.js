const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");
const Utilisateur = require("./Utilisateur");
const Oeuvre = require("./Oeuvre");

const Avis = sequelize.define("Avis", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  note: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1, // Correction : les notes commencent à 1
      max: 5,
    },
  },
  commentaire: {
    type: DataTypes.TEXT,
  },
  date_avis: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

Avis.belongsTo(Utilisateur, {
  foreignKey: "id_utilisateur",
  as: "utilisateur",
});
Avis.belongsTo(Oeuvre, { foreignKey: "id_oeuvre", as: "oeuvre" }); // Ajout d'un alias pour plus de clarté

module.exports = Avis;
