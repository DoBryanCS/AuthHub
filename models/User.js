import crypto from "crypto";

export default class User {
  constructor(id, username, password, role_id, email, first_name, last_name) {
    this.id = id;
    this.username = username;
    this.salt = crypto.randomBytes(16).toString("hex");
    this.password_hash = crypto
      .pbkdf2Sync(password, this.salt, 1000, 64, "sha512")
      .toString("hex");
    this.role_id = role_id;
    this.email = email;
    this.first_name = first_name;
    this.last_name = last_name;
    this.created_at = new Date();
    this.failed_attempts = 0;
    this.lock_until = null;
  }

  validatePassword(password) {
    const hash = crypto
      .pbkdf2Sync(password, this.salt, 1000, 64, "sha512")
      .toString("hex");
    return this.password_hash === hash;
  }
}
