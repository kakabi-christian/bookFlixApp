const Oeuvre = require("../models/Oeuvre");
const Avis = require("../models/Avis");
const path = require("path");
const multer = require("multer");

// Configuration de multer pour gérer les fichiers
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Dossier où les fichiers seront stockés
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Renommer le fichier avec un timestamp
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const fileTypes = /jpeg|jpg|png/;
    const extname = fileTypes.test(
      path.extname(file.originalname).toLowerCase()
    );
    const mimetype = fileTypes.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error("Seuls les fichiers JPEG, JPG et PNG sont autorisés"));
    }
  },
});

exports.uploadMiddleware = upload.single("image_url"); // Middleware pour un seul fichier

exports.getAll = async (req, res) => {
  try {
    const oeuvres = await Oeuvre.findAll({
      order: [["date_ajout", "DESC"]],
    });

    const oeuvresWithNotes = await Promise.all(
      oeuvres.map(async (oeuvre) => {
        const avis = await Avis.findAll({
          where: { id_oeuvre: oeuvre.id },
          attributes: ["note"],
        });

        const moyenneNote = avis.length
          ? (
              avis.reduce((acc, curr) => acc + curr.note, 0) / avis.length
            ).toFixed(1)
          : 0;

        return {
          ...oeuvre.toJSON(),
          note: moyenneNote,
        };
      })
    );

    //console.log(oeuvresWithNotes);

    res.json(oeuvresWithNotes);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

exports.getOne = async (req, res) => {
  const { id } = req.params;

  try {
    const oeuvre = await Oeuvre.findByPk(id);
    if (!oeuvre) {
      return res.status(404).json({ message: "Œuvre introuvable" });
    }

    const avis = await Avis.findAll({
      where: { id_oeuvre: id },
      attributes: ["note"],
    });

    const moyenneNote = avis.length
      ? (avis.reduce((acc, curr) => acc + curr.note, 0) / avis.length).toFixed(
          1
        )
      : 0;

    res.json({
      ...oeuvre.toJSON(),
      note: moyenneNote,
    });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

exports.create = async (req, res) => {
  const { titre, type, resume, annee_sortie, genre, auteur_ou_realisateur, duree, nb_pages, isbn, langue } = req.body;
  const image_url = req.file ? req.file.path : null;

  try {
    if (type === "film") {
      if (!duree) {
        return res
          .status(400)
          .json({ erreur: "La durée est obligatoire pour un film." });
      }
    } else if (type === "livre") {
      if (!nb_pages || !isbn) {
        return res.status(400).json({
          erreur:
            "Le nombre de pages et l'ISBN sont obligatoires pour un livre.",
        });
      }
    } else {
      return res
        .status(400)
        .json({ erreur: "Le type doit être 'film' ou 'livre'." });
    }

    const oeuvre = await Oeuvre.create({
      titre,
      type,
      resume,
      annee_sortie,
      genre,
      image_url,
      auteur_ou_realisateur,
      duree,
      nb_pages,
      isbn,
      langue,
    });

    res.status(201).json(oeuvre);
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const image_url = req.file ? req.file.path : null;

  try {
    const oeuvre = await Oeuvre.findByPk(id);
    if (!oeuvre) {
      return res.status(404).json({ message: "Œuvre introuvable" });
    }

    await oeuvre.update({
      ...req.body,
      image_url: image_url || oeuvre.image_url, 
    });

    res.json(oeuvre);
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;

  try {
    const oeuvre = await Oeuvre.findByPk(id);
    if (!oeuvre) {
      return res.status(404).json({ message: "Œuvre introuvable" });
    }

    await oeuvre.destroy();
    res.json({ message: "Œuvre supprimée avec succès" });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};
