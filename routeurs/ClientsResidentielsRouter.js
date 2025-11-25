import { Router } from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();
const publicDir = path.join(__dirname, "..", "public");

router.get("/", (_req, res) => {
    res.sendFile(path.join(publicDir, "clients-residentiels.html"));
});

export default router;
