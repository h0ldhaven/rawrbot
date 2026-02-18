import fs from "fs";
import path from "path";

const directories = [
  { name: "commands", path: path.resolve(__dirname, "..", "..", "commands") },
  { name: "events", path: path.resolve(__dirname, "..", "..", "events") },
];

directories.forEach(dir => {
  const indexPath = path.join(dir.path, "index.ts");

  if (!fs.existsSync(dir.path)) {
    console.warn(`⚠️ Dossier introuvable : ${dir.path}, skip.`);
    return;
  }

  const files = fs
    .readdirSync(dir.path)
    .filter(f => f.endsWith(".ts") && f !== "index.ts");

  const exportsLines = files.map(f => {
    const name = path.basename(f, ".ts");
    return `export { default as ${name} } from "./${name}";`;
  });

  const newContent = exportsLines.join("\n") + "\n";

  // On vérifie si le fichier existe déjà et si le contenu a changé
  const oldContent = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, "utf8") : null;
  if (oldContent === newContent) {
    console.log(`⏩ Index inchangé pour ${dir.name}, pas d'écriture nécessaire`);
    return;
  }

  fs.writeFileSync(indexPath, newContent);
  console.log(`✅ Index mis à jour pour ${dir.name} (${files.length} fichiers)`);
});