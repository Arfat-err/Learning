let data = [];

async function fetchData() {
  let res = await fetch("https://jsonplaceholder.typicode.com/posts");
  let fetchData = await res.json();
  data = fetchData;
  cardData();
}

let container = document.querySelector(".container");
function cardData() {
  console.log(data);
  data.forEach((item) => {
    let card = document.createElement("div");
    card.className = "card";
    let h2 = document.createElement("h2");
    h2.innerText = item.id;
    let p = document.createElement("p");
    p.innerText = item.title;
    container.append(h2, p);
  });
}

fetchData();
