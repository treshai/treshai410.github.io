const button = document.getElementById("dogButton");
const dogImage = document.getElementById("dogImage");
const loadingText = document.getElementById("loading");

button.addEventListener("click", () => {
  loadingText.style.display = "block";
  dogImage.style.display = "none";

  fetch("https://dog.ceo/api/breeds/image/random")
    .then(response => response.json())
    .then(data => {
      loadingText.style.display = "none";

      dogImage.src = data.message;
      dogImage.style.display = "block";
    })
    
});
