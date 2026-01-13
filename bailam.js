const fixedText = "Tôi là một người giỏi!!!"
let index = 0;

const ta = document.getElementById("word");
ta.addEventListener("keydown", e => {
    e.preventDefault();
    if (index === fixedText.length) {
        index = 0
        ta.value = ""
    }
        ta.value += fixedText[index];
        index++;

})