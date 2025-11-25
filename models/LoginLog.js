export default class LoginLog {
  constructor(
    id,
    user_id,
    log_type,
    username_attempted,
    attempt_date,
    success,
    ip_address,
    details,
  ) {
    this.id = id;
    this.user_id = user_id;
    this.log_type = log_type;
    this.username_attempted = username_attempted;
    this.attempt_date = attempt_date;
    this.success = success;
    this.ip_address = ip_address;
    this.details = details;
  }
}
