const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");
const Utilisateur = require("./Utilisateur");
const Commentaire = require("./Commentaire");

const CommentaireReaction = sequelize.define("CommentaireReaction", {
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

CommentaireReaction.belongsTo(Utilisateur, { foreignKey: "id_utilisateur" });
CommentaireReaction.belongsTo(Commentaire, { foreignKey: "id_commentaire" });

module.exports = CommentaireReaction;
