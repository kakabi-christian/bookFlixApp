const jwt = require("jsonwebtoken");

function required(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    console.log("Token manquant");
    return res.status(401).json({ message: "Token manquant" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //console.log("Token décodé :", decoded);
    req.utilisateur = decoded;
    next();
  } catch (err) {
    console.error("Erreur de vérification du token :", err.message);
    res.status(401).json({ message: "Token invalide" });
  }
}
function hasRole(role) {
  return (req, res, next) => {
    if (!req.utilisateur || req.utilisateur.role !== role) {
      return res.status(403).json({ message: "Accès interdit" });
    }
    next();
  };
}

module.exports = { required, hasRole };
