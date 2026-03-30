let cart = JSON.parse(localStorage.getItem("cart")) || [];

function render(){
  let html = "";

  cart.forEach(item => {
    html += `
    <div class="item">
      <h3>${item.name}</h3>
      <p>Qty: ${item.qty}</p>
      <button onclick="inc(${item.id})">+</button>
      <button onclick="dec(${item.id})">-</button>
      <button onclick="del(${item.id})">Delete</button>
    </div>`;
  });

  document.getElementById("cartItems").innerHTML = html;
}

function inc(id){
  let item = cart.find(i => i.id === id);
  item.qty++;
  update();
}

function dec(id){
  let item = cart.find(i => i.id === id);
  if(item.qty > 1) item.qty--;
  update();
}

function del(id){
  cart = cart.filter(i => i.id !== id);
  update();
}

function update(){
  localStorage.setItem("cart", JSON.stringify(cart));
  render();
}

render();
