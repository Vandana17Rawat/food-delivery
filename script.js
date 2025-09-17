// Products array (8 items)
const products = [
  {name:'Aloo Ke Gutke', price:120, img:'https://www.atulyampangot.com/images/kumaoni-dishes/Aloo-Ke-Gutke.jpg', desc:'Spicy potato dish'},
  {name:'Kafuli', price:150, img:'https://images.slurrp.com/prod/articles/i0vauby5er.webp', desc:'Spinach curry'},
  {name:'Chainsoo', price:180, img:'https://www.namasteindiatrip.org/wp-content/uploads/2022/08/Chainsoo-Food.jpg', desc:'Black gram curry'},
  {name:'Bhatt Ki Churkani', price:200, img:'https://i.ytimg.com/vi/SBZk1iwcq-Y/maxresdefault.jpg', desc:'Black soybeans curry'},
  {name:'Bhang Ki Chutney', price:60, img:'https://hindi.boldsky.com/img/2023/07/bhang-ki-chutney1-1689178785.jpg', desc:'Hemp seed chutney'},
  {name:'Singori', price:100, img:'https://i2.wp.com/almoramithai.com/wp-content/uploads/2021/07/singori-mithai-online-1000x500.jpeg', desc:'Sweet made with khoya'},
  {name:'Jholi', price:160, img:'https://tse2.mm.bing.net/th/id/OIP.jeeKevhDM92WUpd3IqFx9QHaFi?pid=Api&P=0&h=180', desc:'Spiced buttermilk'},
  {name:'Gahat Ki Dal', price:140, img:'https://www.uttarakhandfoods.com/wp-content/uploads/2013/06/Gahat-kulath-ki-Daal-9-1.jpg', desc:'Soybean lentil curry'},
  {name:'Sana hua Nimboo', price:100, img:'https://tse2.mm.bing.net/th/id/OIP.djFDnEc9pz3xe59s7PlZXwHaDn?pid=Api&P=0&h=180', desc:'Masala Lemon'},

];

// Render menu cards
const menuContainer = document.getElementById('menuContainer');
products.forEach(p => {
  menuContainer.innerHTML += `
    <div class="card">
      <img src="${p.img}" alt="${p.name}">
      <div class="card-content">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <p class="price">₹${p.price}</p>
        <button class="add-btn" onclick="addToCart('${p.name}',${p.price})">Add to Cart</button>
      </div>
    </div>`;
});

// Cart functionality
let cart = [];

function addToCart(name, price){
  const found = cart.find(i => i.name === name);
  if(found){
    found.qty++;
  } else {
    cart.push({name, price, qty:1});
  }
  renderCart();
}

function increaseQty(name){
  const found = cart.find(i => i.name === name);
  if(found){
    found.qty++;
    renderCart();
  }
}

function decreaseQty(name){
  const found = cart.find(i => i.name === name);
  if(found){
    found.qty--;
    if(found.qty === 0){
      cart = cart.filter(i => i.name !== name);
    }
    renderCart();
  }
}

function renderCart(){
  const cartItemsDiv = document.getElementById('cartItems');
  cartItemsDiv.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <span>${item.name}</span>
        <span>
          <button onclick="decreaseQty('${item.name}')">−</button>
          ${item.qty}
          <button onclick="increaseQty('${item.name}')">+</button>
        </span>
        <span>₹${item.price*item.qty}</span>
      </div>`;
  });

  document.getElementById('cartTotal').innerText = total;
  document.getElementById('cartCount').innerText = cart.length;
}

// Cart modal functions
function openCart(){document.getElementById('cartModal').style.display='block'; renderCart();}
function closeCart(){document.getElementById('cartModal').style.display='none';}

// Checkout
function checkout(){
  if(cart.length === 0){alert('Cart is empty'); return;}
  let total = cart.reduce((acc,i)=>acc + i.price*i.qty,0);
  alert('Thanks for your order! Total: ₹' + total);
  cart = [];
  renderCart();
  closeCart();
}

// Login modal
function openLogin(){document.getElementById('loginModal').style.display='block';}
function closeLogin(){document.getElementById('loginModal').style.display='none';}
function login(){
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  if(username && password){
    alert('Welcome, ' + username + '!');
    closeLogin();
  } else {
    alert('Please enter username and password');
  }
}
