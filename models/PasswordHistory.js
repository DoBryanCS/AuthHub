export default class PasswordHistory {
  constructor(id, user_id, password_hash, change_date) {
    this.id = id;
    this.user_id = user_id;
    this.password_hash = password_hash;
    this.change_date = change_date;
  }
}
