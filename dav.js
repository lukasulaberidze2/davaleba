const plus = document.querySelector('.plus');
const minus = document.querySelector('.minus');
const qty = document.querySelector('.qty');

const addCart = document.querySelector('.add-cart');
const cartCount = document.querySelector('.cart-count');
const cartBtn = document.querySelector('.cart-btn');
const cartDropdown = document.querySelector('.cart-dropdown');
const cartContent = document.querySelector('.cart-content');

const thumbs = document.querySelectorAll('.thumb');
const mainImage = document.querySelector('.main-image');

const burger = document.querySelector('.burger');
const mobileMenu = document.querySelector('.mobile-menu');
const overlay = document.querySelector('.overlay');
const closeMenu = document.querySelector('.close-menu');

const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const closeLightbox = document.querySelector('.close');

let quantity = 0;

const images = [
  'https://picsum.photos/600/600?1',
  'https://picsum.photos/600/600?2',
  'https://picsum.photos/600/600?3',
  'https://picsum.photos/600/600?4'
];

plus.addEventListener('click', () => {

  quantity++;

  qty.innerText = quantity;

});

minus.addEventListener('click', () => {

  if(quantity > 0){

    quantity--;

    qty.innerText = quantity;

  }

});

thumbs.forEach((thumb,index)=>{

  thumb.addEventListener('click',()=>{

    mainImage.src = images[index];

    thumbs.forEach(item=>{
      item.classList.remove('active');
    });

    thumb.classList.add('active');

  });

});

addCart.addEventListener('click',()=>{

  if(quantity === 0) return;

  cartCount.style.display = 'block';

  cartCount.innerText = quantity;

  cartContent.innerHTML = `
  
    <div class="cart-item">

      <img src="${images[0]}">

      <div class="cart-info">

        Fall Limited Edition Sneakers
        <br>
        $125 x ${quantity}
        <b>$${125 * quantity}</b>

      </div>

      <button class="delete-btn">
        🗑
      </button>

    </div>

    <button class="checkout">
      Checkout
    </button>

  `;

  const deleteBtn = document.querySelector('.delete-btn');

  deleteBtn.addEventListener('click',()=>{

    cartContent.innerHTML = `
      <div class="empty">
        Your cart is empty.
      </div>
    `;

    cartCount.style.display = 'none';

  });

});

cartBtn.addEventListener('click',()=>{

  cartDropdown.classList.toggle('active');

});

burger.addEventListener('click',()=>{

  mobileMenu.classList.add('active');

  overlay.classList.add('active');

});

closeMenu.addEventListener('click',()=>{

  mobileMenu.classList.remove('active');

  overlay.classList.remove('active');

});

overlay.addEventListener('click',()=>{

  mobileMenu.classList.remove('active');

  overlay.classList.remove('active');

});

mainImage.addEventListener('click',()=>{

  if(window.innerWidth > 768){

    lightbox.classList.add('active');

    lightboxImage.src = mainImage.src;

  }

});

closeLightbox.addEventListener('click',()=>{

  lightbox.classList.remove('active');

});