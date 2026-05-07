function checkPassword() {

    let password = document.getElementById("password").value;
    let strength = document.getElementById("strength");
    let suggestion = document.getElementById("suggestion");

    let score = 0;

    // Length Check
    if(password.length >= 8)
        score++;

    // Uppercase Check
    if(/[A-Z]/.test(password))
        score++;

    // Lowercase Check
    if(/[a-z]/.test(password))
        score++;

    // Number Check
    if(/[0-9]/.test(password))
        score++;

    // Special Character Check
    if(/[@#$%^&*!]/.test(password))
        score++;

    // Strength Result
    if(score <= 2){
        strength.innerHTML = "Weak Password";
        strength.style.color = "red";
    }
    else if(score <= 4){
        strength.innerHTML = "Medium Password";
        strength.style.color = "orange";
    }
    else{
        strength.innerHTML = "Strong Password";
        strength.style.color = "green";
    }

    // Suggestions
    let tips = [];

    if(password.length < 8)
        tips.push("Use at least 8 characters");

    if(!/[A-Z]/.test(password))
        tips.push("Add uppercase letters");

    if(!/[0-9]/.test(password))
        tips.push("Include numbers");

    if(!/[@#$%^&*!]/.test(password))
        tips.push("Use special characters");

    suggestion.innerHTML = tips.join("<br>");
}