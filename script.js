const twitterLink = document.querySelector("aside section:last-of-type a");

if (twitterLink) {
  twitterLink.remove();
}

const continuaALeggere = document.querySelector(".hero a");

continuaALeggere.addEventListener("click", function (event) {
  event.preventDefault();

  const heroSection = document.querySelector(".hero");

  heroSection.remove();
});

const autori = document.querySelectorAll(".author");

autori.forEach(function (autore) {
  autore.addEventListener("mouseover", function () {
    alert(autore.textContent);
  });
});
