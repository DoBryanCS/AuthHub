import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import LoginRouter from "./routeurs/LoginRouter.js";
import AdminRouter from "./routeurs/AdminRouter.js";
import ClientsResidentielsRouter from "./routeurs/ClientsResidentielsRouter.js";
import ClientsAffairesRouter from "./routeurs/ClientsAffairesRouter.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use("/login", LoginRouter);
app.use("/admin", AdminRouter);
app.use("/clients-residentiels", ClientsResidentielsRouter);
app.use("/clients-affaires", ClientsAffairesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`UI available on http://localhost:${PORT}`);
});
