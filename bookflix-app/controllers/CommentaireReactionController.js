const CommentaireReaction = require("../models/CommentaireReaction");

exports.react = async (req, res) => {
  const { commentaireId } = req.params;
  const { type_reaction } = req.body;
  const utilisateurId = req.utilisateur.id;

  try {
    // Vérifier si une réaction existe déjà pour cet utilisateur et ce commentaire
    const reactionExistante = await CommentaireReaction.findOne({
      where: { id_utilisateur: utilisateurId, id_commentaire: commentaireId },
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
    const nouvelleReaction = await CommentaireReaction.create({
      id_utilisateur: utilisateurId,
      id_commentaire: commentaireId,
      type_reaction,
    });

    res.status(201).json(nouvelleReaction);
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
};
