const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");
const Utilisateur = require("./Utilisateur");
const Avis = require("./Avis");

const AvisReaction = sequelize.define("AvisReaction", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  type_reaction: {
    type: DataTypes.ENUM("like", "dislike"),
    allowNull: false,
  },
});

AvisReaction.belongsTo(Utilisateur, { foreignKey: "id_utilisateur" });
AvisReaction.belongsTo(Avis, { foreignKey: "id_avis" });

module.exports = AvisReaction;
