const URL =
  "https://iskarr.github.io/austindonovan.github.io/api/business.json";

let cardSection = document.querySelector("section");
let para = document.createElement("p");
const business = fetch(URL)
  .then((response) => response.json())
  .then((jsObject) => {
    let business = jsObject.business;
    console.log(jsObject);

    //business.forEach(createCard);
    for (let i = 0; i < business.length; i++) {
      // console.log(business[i].name);
      // You must include your javascript below to display the following information:
      // 1. business names, 2.business image,
      // 3. business locations, 4. business descriptions
      // Here is an example for the name to start you off.

      // Creates card and places business name in h2 element
      let card = document.createElement("section");
      // Adds a classname to the section element above
      card.className = "card";
      cardSection.appendChild(card);

      let imageBox = document.createElement("div");
      card.appendChild(imageBox);
      imageBox.className = "imageBox";

      let image = document.createElement("img");
      image.src = business[i].imageurl;

      imageBox.appendChild(image);

      let textBox = document.createElement("div");
      card.appendChild(textBox);
      textBox.className = "textBox";

      let h1 = document.createElement("h1");
      h1.textContent = business[i].name;
      textBox.appendChild(h1);

      let h2 = document.createElement("h2");
      h2.textContent = business[i].address;
      textBox.appendChild(h2);

      let h3 = document.createElement("h3");
      h3.textContent = business[i].description;
      textBox.appendChild(h3);
    }
  });
function createCard(i) {
  let card = document.createElement("div");
  card.className = "businessCard";
  let h1 = document.createElement("h1");
  cardSection.appendChild(card);
  h1.textContent = business;
  console.log(h1);

  card.appendChild(h1);
}
