const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");

const Utilisateur = sequelize.define("Utilisateur", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nom: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
  },
  mot_de_passe: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  photo_profil: {
    type: DataTypes.STRING, // URL ou chemin vers l'image
    allowNull: true,
  },
  role: {
    type: DataTypes.ENUM("utilisateur", "admin"), // Rôles possibles
    defaultValue: "utilisateur",
  },
  date_inscription: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

module.exports = Utilisateur;
