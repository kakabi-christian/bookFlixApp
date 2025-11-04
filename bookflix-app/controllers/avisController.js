const Avis = require("../models/Avis");
const Utilisateur = require("../models/Utilisateur");
const Oeuvre = require("../models/Oeuvre");

exports.getAll = async (req, res) => {
  try {
    const avis = await Avis.findAll({
      include: [
        { model: Utilisateur, attributes: ["nom"] },
        { model: Oeuvre, attributes: ["titre"] },
      ],
      order: [["date_avis", "DESC"]],
    });
    res.json(avis);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

exports.create = async (req, res) => {
  const { oeuvre_id, note, commentaire } = req.body;

  // Validation de la note
  if (!note || note < 1 || note > 5) {
    return res
      .status(400)
      .json({ message: "La note doit être comprise entre 1 et 5." });
  }

  try {
    const avis = await Avis.create({
      oeuvre_id,
      utilisateur_id: req.utilisateur.id, // Assurez-vous que l'utilisateur est authentifié
      note,
      commentaire,
    });

    res.status(201).json(avis);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la création de l'avis.", error });
  }
};

exports.getByOeuvre = async (req, res) => {
  const { oeuvreId } = req.params;
  //console.log("ID de l'œuvre reçu :", oeuvreId);

  if (!oeuvreId) {
    return res.status(400).json({ message: "L'ID de l'œuvre est requis." });
  }

  try {
    const oeuvre = await Avis.findByPk(oeuvreId, {
      attributes: ["note"],
    });

    if (!oeuvre) {
      return res.status(404).json({ message: "Œuvre introuvable." });
    }

    //console.log("Œuvre trouvée :", oeuvre.toJSON());

    const avis = await Avis.findAll({
      where: { id_oeuvre: oeuvreId },
      include: [
        {
          model: Utilisateur,
          as: "utilisateur",
          attributes: ["nom", "photo_profil"],
        },
      ], // Utilisation explicite de l'alias "utilisateur"
      order: [["date_avis", "DESC"]],
    });
    res.json({
      note: oeuvre.note,
      avis,
    });
  } catch (err) {
    console.error("Erreur Sequelize :", err);
    res.status(500).json({ erreur: err.message });
  }
};

exports.getByUtilisateur = async (req, res) => {
  const utilisateurId = req.utilisateur.id;

  try {
    const avis = await Avis.findAll({
      where: { utilisateurId },
      include: [{ model: Oeuvre, attributes: ["titre"] }],
      order: [["date_avis", "DESC"]],
    });
    res.json(avis);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { note, commentaire } = req.body;
  const utilisateurId = req.utilisateur.id;

  try {
    // Vérifier si l'avis existe et appartient à l'utilisateur connecté
    const avis = await Avis.findOne({
      where: { id, utilisateurId },
    });

    if (!avis) {
      return res
        .status(404)
        .json({ message: "Avis introuvable ou non autorisé" });
    }

    // Mettre à jour les champs
    await avis.update({ note, commentaire });

    res.json({ message: "Avis mis à jour avec succès", avis });
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  const utilisateurId = req.utilisateur.id;

  try {
    // Vérifier si l'avis existe et appartient à l'utilisateur connecté
    const avis = await Avis.findOne({
      where: { id, utilisateurId },
    });

    if (!avis) {
      return res
        .status(404)
        .json({ message: "Avis introuvable ou non autorisé" });
    }

    // Supprimer l'avis
    await avis.destroy();

    res.json({ message: "Avis supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};
