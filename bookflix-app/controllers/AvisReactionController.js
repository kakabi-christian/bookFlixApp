const AvisReaction = require("../models/AvisReaction");

exports.react = async (req, res) => {
  const { avisId } = req.params;
  const { type_reaction } = req.body;
  const utilisateurId = req.utilisateur.id;

  try {
    // Vérifier si une réaction existe déjà pour cet utilisateur et cet avis
    const reactionExistante = await AvisReaction.findOne({
      where: { id_utilisateur: utilisateurId, id_avis: avisId },
    });

    if (reactionExistante) {
      // Si la réaction est identique, la supprimer (toggle)
      if (reactionExistante.type_reaction === type_reaction) {
        await reactionExistante.destroy();
        return res.json({ message: "Réaction supprimée avec succès" });
      }

      // Sinon, mettre à jour la réaction
      reactionExistante.type_reaction = type_reaction;
      await reactionExistante.save();
      return res.json({ message: "Réaction mise à jour avec succès" });
    }

    // Créer une nouvelle réaction
    const nouvelleReaction = await AvisReaction.create({
      id_utilisateur: utilisateurId,
      id_avis: avisId,
      type_reaction,
    });

    res.status(201).json(nouvelleReaction);
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
};
