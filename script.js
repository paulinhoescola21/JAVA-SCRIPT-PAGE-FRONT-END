const imagem = document.querySelector("#w-ronaldo");
const som = document.querySelector("#som");

imagem.addEventListener("click", () => {
    som.currentTime = 0;
    som.play();
});