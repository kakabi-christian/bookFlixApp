const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");
const Avis = require("./Avis");
const Utilisateur = require("./Utilisateur");

const Commentaire = sequelize.define("Commentaire", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  texte: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  date_commentaire: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

Commentaire.belongsTo(Avis, { foreignKey: "id_avis" });
Commentaire.belongsTo(Utilisateur, { foreignKey: "id_utilisateur" });
Commentaire.belongsTo(Commentaire, {
  foreignKey: "id_commentaire_parent",
  onDelete: "CASCADE",
});

module.exports = Commentaire;
