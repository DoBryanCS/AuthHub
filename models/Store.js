import Role from "./Role.js";
import User from "./User.js";

const roles = [
  new Role(1, "Administrateur"),
  new Role(2, "Préposé aux clients résidentiels"),
  new Role(3, "Préposé aux clients d'affaires"),
];

const users = [
  new User(1, "admin", "admin", 1, "admin@authhub.com", "Admin", "User"),
  new User(
    2,
    "residentiel",
    "residentiel",
    2,
    "residentiel@authhub.com",
    "Residentiel",
    "User",
  ),
  new User(
    3,
    "affaires",
    "affaires",
    3,
    "affaires@authhub.com",
    "Affaires",
    "User",
  ),
];

const passwordHistories = [];
const loginLogs = [];

export { roles, users, passwordHistories, loginLogs };
