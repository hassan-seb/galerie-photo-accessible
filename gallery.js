function upDate(previewPic) {
    const display = document.getElementById("image");
    display.textContent = previewPic.alt;
    display.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    const display = document.getElementById("image");
    display.style.backgroundImage = "url('')";
    display.textContent = "Survolez ou sélectionnez une image ci-dessous pour l'afficher.";
}