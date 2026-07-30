import express from "express";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════╗
║     🎮 Algoritmista 🎮        ║
║                               ║
║  Servidor rodando em:         ║
║  http://localhost:${PORT}        ║
║                               ║
║  Pressione Ctrl+C para parar  ║
╚═══════════════════════════════╝
  `);
});
