const User = require("../models/User");
const bcrypt = require("bcrypt"); // pour comparer le mot de passe hashé

exports.register = async (req, res) => {
  try {
    const { nom, prenom, email, password } = req.body;

    // Vérifier si l'email existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    // Créer le nouvel utilisateur
    const newUser = new User({ nom, prenom, email, password });

    // Sauvegarder dans MongoDB
    await newUser.save();

    // ← Ici tu ajoutes le console.log
    console.log("Utilisateur créé :", newUser);

    // Répondre au front
    res.status(201).json({ message: "Inscription réussie !" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Connexion
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Chercher l'utilisateur par email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email ou mot de passe incorrect" });
    }

    // Vérifier le mot de passe (clair)
    if (user.password !== password) {
      return res.status(400).json({ message: "Email ou mot de passe incorrect" });
    }

    res.status(200).json({ message: "Connexion réussie !" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};