const images = [
  { src: "starling.avif", title: "Amethyst Starling" },
  { src: "martin.avif", title: "Purple Martin" },
  { src: "roller.avif", title: "Lilac Breasted Roller" },
];

images.forEach((img) => {
  document.querySelector("section").innerHTML += `
    <article class="card">
      <img src="${img.src}" alt="${img.title}" onclick="showImage('${img.src}')" />
      <h3>${img.title}</h3>
    </article>
  `;
});

function showImage(name) {
  document.querySelector("#bigImage").src = name;
  document.querySelector("#lightbox").style.display = "block";
}

function hideImage() {
  document.querySelector("#lightbox").style.display = "none";
}

