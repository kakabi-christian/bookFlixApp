const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");

const Oeuvre = sequelize.define("Oeuvre", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  titre: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM("film", "livre"),
    allowNull: false,
  },
  resume: {
    type: DataTypes.TEXT,
  },
  annee_sortie: {
    type: DataTypes.INTEGER,
    validate: {
      min: 1900, // Correction : année minimale réaliste
      max: new Date().getFullYear(), // Année maximale : année actuelle
    },
  },
  genre: {
    type: DataTypes.STRING(100),
  },
  image_url: {
    type: DataTypes.TEXT,
  },
  auteur_ou_realisateur: {
    type: DataTypes.STRING(255),
  },
  duree: {
    type: DataTypes.INTEGER,
    validate: {
      min: 1,
      isFilm(value) {
        if (this.type === "film" && !value) {
          throw new Error("La durée est requise pour les films.");
        }
      },
    },
  },
  nb_pages: {
    type: DataTypes.INTEGER,
    validate: {
      min: 1,
      isLivre(value) {
        if (this.type === "livre" && !value) {
          throw new Error("Le nombre de pages est requis pour les livres.");
        }
      },
    },
  },
  isbn: {
    type: DataTypes.STRING(40),
    validate: {
      isLivre(value) {
        if (this.type === "livre" && !value) {
          throw new Error("Le code ISBN est requis pour les livres.");
        }
      },
    },
  },
  langue: {
    type: DataTypes.STRING(10),
  },
  date_ajout: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

module.exports = Oeuvre;
