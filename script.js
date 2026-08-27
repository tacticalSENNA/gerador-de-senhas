const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const complexitySlider = document.getElementById("complexity");
const complexityValue = document.getElementById("complexityValue");
const generateButton = document.getElementById("generateButton");
const passwordInput = document.getElementById("password");
const copyButton = document.getElementById("copyButton");
    copyButton.addEventListener("click", function() {
        navigator.clipboard.writeText(passwordInput.value);
        copyButton.textContent = "Copiado ✓"
        setTimeout(function() {
            copyButton.textContent = "Copiar";
        }, 2000);
    });
const strengthValue = document.getElementById("strengthValue");
const strengthProgress = document.getElementById("strengthProgress")

const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%&*";

function randomCharacter(characters) {
    const randomArray = new Uint32Array(1);
    crypto.getRandomValues(randomArray);

    const randomIndex = randomArray[0] % characters.length;

    return characters[randomIndex];
}

function checkStrength(password) {

    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (/[a-z]/.test(password)) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    if (score <=1) {
        return "Elementar";
    }

    if (score <= 2) {
        return "Forte";
    }

    if (score === 3) {
        return "Muito Forte";
    }

    if (score === 4) {
        return "Júlio Balestrin";
    }

    return "Pesadelo de Hacker";
}

generateButton.addEventListener("click", function() {

    let password = "";
    let complexity = Number(complexitySlider.value);
    let characters = "";

    if (complexity >= 1) {
        characters += lowercase;
    }

    if (complexity >= 2) {
        characters += uppercase;
    }

    if (complexity >= 3) {
        characters += numbers;
    }

    if (complexity >= 4) {
        characters += symbols;
    }

    // Garante pelo menos um caractere de cada categoria escolhida
    password += randomCharacter(lowercase);

    if (complexity >= 2) {
        password += randomCharacter(uppercase);
    }

    if (complexity >= 3) {
        password += randomCharacter(numbers);
    }

    if (complexity >= 4) {
        password += randomCharacter(symbols);
    }

    // Completa a senha até atingir o comprimento escolhido
    while (password.length < Number(lengthSlider.value)) {
        password += randomCharacter(characters);
    }

passwordInput.value = password;
const strength = checkStrength(password);
strengthValue.textContent = strength;

    if (strength === "Fraca") {
        strengthProgress.style.width = "25%";
        strengthProgress.style.backgroundColor = "red";

    }else if (strength === "Média") {
        strengthProgress.style.width = "50%";
        strengthProgress.style.backgroundColor = "orange";
    
    }else if (strength === "Fortão") {
        strengthProgress.style.width = "75%";
        strengthProgress.style.backgroundColor = "yellow";

    }else if (strength === "Júlio Balestrin") {
        strengthProgress.style.width = "100%";
        strengthProgress.style.backgroundColor = "green";
    }

});

lengthSlider.addEventListener("input", function() {
lengthValue.textContent = lengthSlider.value;
});

complexitySlider.addEventListener("input", function() {
    const complexity = Number(complexitySlider.value);
    console.log(complexitySlider.value);
    
    if (complexity === 1) {
        complexityValue.textContent = "Simples";

    } else if (complexity === 2) {
        complexityValue.textContent = "Média";

    } else if (complexity === 3) {
        complexityValue.textContent = "Forte";

    } else if (complexity === 4) {
        complexityValue.textContent = "Muito Forte";

    } else if (complexity === 5) {
        complexityValue.textContent = "Insana";
    }

});