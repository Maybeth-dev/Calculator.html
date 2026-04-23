function addValue(value) {
    document.getElementById('userInput').value += value;
}

function evaluateResult() {
    let userValue = document.getElementById('userInput').value;
    try {
        let result = eval(userValue);
        document.getElementById("answer").innerText = result;
    } catch (error) {
        document.getElementById("answer").innerText = "Error";
    }
}

function clearScreen() {
    document.getElementById('userInput').value = "";
    document.getElementById('answer').innerText = "";
}
