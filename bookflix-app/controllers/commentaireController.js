const Commentaire = require("../models/Commentaire");
const Utilisateur = require("../models/Utilisateur");

exports.getAllByAvis = async (req, res) => {
  const { avisId } = req.params;

  try {
    const commentaires = await Commentaire.findAll({
      where: { id_avis: avisId },
      include: [{ model: Utilisateur, attributes: ["nom"] }],
      order: [["date_commentaire", "DESC"]],
    });
    res.json(commentaires);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

exports.create = async (req, res) => {
  const { avisId } = req.params;
  const { texte, id_commentaire_parent } = req.body;
  const utilisateurId = req.utilisateur.id;

  try {
    const commentaire = await Commentaire.create({
      id_avis: avisId,
      id_utilisateur: utilisateurId,
      id_commentaire_parent,
      texte,
    });

    res.status(201).json(commentaire);
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  const utilisateurId = req.utilisateur.id;

  try {
    const commentaire = await Commentaire.findOne({
      where: { id, id_utilisateur: utilisateurId },
    });

    if (!commentaire) {
      return res
        .status(404)
        .json({ message: "Commentaire introuvable ou non autorisé" });
    }

    await commentaire.destroy();
    res.json({ message: "Commentaire supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};
