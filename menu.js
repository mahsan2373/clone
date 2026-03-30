let products = [
  {id:1,name:"Cake",price:1200},
  {id:2,name:"Chips",price:100},
  {id:3,name:"Biscuits",price:200}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let html = "";
products.forEach(p => {
  html += `
  <div class="card">
    <h3>${p.name}</h3>
    <p>Rs ${p.price}</p>
    <button onclick="addToCart(${p.id})">Add</button>
  </div>`;
});

document.getElementById("products").innerHTML = html;

function addToCart(id){
  let item = cart.find(i => i.id === id);
  if(item){
    item.qty++;
  } else {
    let product = products.find(p => p.id === id);
    cart.push({...product, qty:1});
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}
🛒 4. CART / ORDER PAGE
