const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Utilisateur = require("../models/Utilisateur");
const path = require("path");

const multer = require("multer");
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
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

exports.uploadMiddleware = upload.single("photo_profil"); // Middleware pour un seul fichier

exports.getAll = async (req, res) => {
  try {
    const utilisateurs = await Utilisateur.findAll({
      attributes: ["id", "nom", "email", "photo_profil", "role"],
    });
    res.json(utilisateurs);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

exports.register = async (req, res) => {
  const { nom, email, mot_de_passe, role } = req.body;
  const photo_profil = req.file ? req.file.path : null;

  if (!nom || !email || !mot_de_passe || !role) {
    return res.status(400).json({ erreur: "Tous les champs sont requis." });
  }

  try {
    const hashedPassword = await bcrypt.hash(mot_de_passe, 10);
    const utilisateur = await Utilisateur.create({
      nom,
      email,
      mot_de_passe: hashedPassword,
      photo_profil,
      role,
    });

    res.status(201).json({
      id: utilisateur.id,
      nom: utilisateur.nom,
      email: utilisateur.email,
      photo_profil: utilisateur.photo_profil,
      role: utilisateur.role,
    });
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findByPk(req.params.id, {
      attributes: ["id", "nom", "email", "photo_profil", "role"],
    });

    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    res.json(utilisateur);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

exports.login = async (req, res) => {
  console.log("Login cliqué");
  const { email, mot_de_passe } = req.body;

  try {
    const utilisateur = await Utilisateur.findOne({ where: { email } });

    if (!utilisateur) {
      return res
        .status(401)
        .json({ message: "Email ou mot de passe incorrect." });
    }

    const motDePasseValide = await bcrypt.compare(
      mot_de_passe,
      utilisateur.mot_de_passe
    );

    if (!motDePasseValide) {
      return res
        .status(401)
        .json({ message: "Email ou mot de passe incorrect." });
    }

    const token = jwt.sign(
      {
        id: utilisateur.id,
        email: utilisateur.email,
        nom: utilisateur.nom,
        photo_profil: utilisateur.photo_profil,
        role: utilisateur.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({ token: token, role: utilisateur.role, userId: utilisateur.id }); // Modification ici
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { nom, email, role } = req.body;
  const photo_profil = req.file ? req.file.path : null;

  try {
    const utilisateur = await Utilisateur.findByPk(id);

    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    await utilisateur.update({ nom, email, photo_profil, role });

    res.json({
      id: utilisateur.id,
      nom: utilisateur.nom,
      email: utilisateur.email,
      photo_profil: utilisateur.photo_profil,
      role: utilisateur.role,
    });
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;

  try {
    const utilisateur = await Utilisateur.findByPk(id);

    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    await utilisateur.destroy();
    res.json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};
