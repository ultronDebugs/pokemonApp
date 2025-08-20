var selector = document.getElementById("select");
console.log(selector.options);
var image = document.getElementById("image");
// console.log(image);

async function getInfo() {
  var result = await fetch("https://pokeapi.co/api/v2/pokemon/ditto");
  var data = await result.json();
  console.log(data);
}

getInfo();
