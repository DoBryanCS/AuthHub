import { Router } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { users } from "../models/Store.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();
const publicDir = path.join(__dirname, "..", "public");

router.get("/", (_req, res) => {
  res.sendFile(path.join(publicDir, "login.html"));
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);

  if (user && user.validatePassword(password)) {
    if (user.role_id === 1) {
      res.redirect("/admin");
    } else if (user.role_id === 2) {
      res.redirect("/clients-residentiels");
    } else if (user.role_id === 3) {
      res.redirect("/clients-affaires");
    } else {
      res.redirect("/login?error=2");
    }
  } else {
    res.redirect("/login?error=1");
  }
});

export default router;
