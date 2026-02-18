import fs from "fs";
import path from "path";

/**
 * Liste des dossiers à indexer
 * clé = nom du dossier, valeur = chemin relatif depuis ce script
 */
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

  fs.writeFileSync(indexPath, exportsLines.join("\n") + "\n");

  console.log(`✅ Index généré pour ${dir.name} (${files.length} fichiers)`);
});