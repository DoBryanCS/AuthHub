document.getElementById("security-form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("À implémenter");
});

document.getElementById("resetDefaults").addEventListener("click", () => {
    document.getElementById("pwdExpiryDays").value = 90;
    document.getElementById("forceAfterReset").checked = true;
    document.getElementById("forceAfterLockout").checked = true;
    document.getElementById("minLength").value = 12;
    document.getElementById("requireLower").checked = true;
    document.getElementById("requireUpper").checked = true;
    document.getElementById("requireDigit").checked = true;
    document.getElementById("requireSpecial").checked = true;
    document.getElementById("pwdHistory").value = 5;
});