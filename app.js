const express = require("express");

const app = express();
const PORT = 3001;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", "./views");

const projects = [
  {
    title: "Site E-commerce",
    description: "Boutique en ligne moderne."
  },
  {
    title: "Application de Gestion",
    description: "Gestion des clients et des ventes."
  },
  {
    title: "Landing Page",
    description: "Page marketing optimisée."
  }
];

app.get("/", (req, res) => {
  res.render("myinterface", { projects });
});

app.post("/contact", (req, res) => {
  console.log(req.body);

  res.send(`
    <h1>Merci ${req.body.name} !</h1>
    <p>Votre message a été envoyé avec succès.</p>
    <a href="/">Retour au site</a>
  `);
});

app.listen(PORT, () => {
  console.log(`Serveur démarré : http://localhost:${PORT}`);
});