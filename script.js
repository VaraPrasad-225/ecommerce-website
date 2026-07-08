// ===========================
// ShopVerse JavaScript
// ===========================

// Add to Cart

let cartCount = 0;

const cartButtons = document.querySelectorAll(".cart-btn");
const cartIcon = document.querySelector(".fa-shopping-cart");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cartIcon.innerHTML = `🛒 ${cartCount}`;

        alert("Product added to cart!");

    });

});

// Buy Now

const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert("Redirecting to Checkout...");

    });

});

// Newsletter

const newsletterForm = document.querySelector(".newsletter form");

if(newsletterForm){

newsletterForm.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you for subscribing!");

newsletterForm.reset();

});

}

// Search

const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup",function(){

let filter = this.value.toLowerCase();

let products = document.querySelectorAll(".product-card");

products.forEach(product=>{

let name = product.querySelector("h3").innerText.toLowerCase();

if(name.includes(filter)){

product.style.display="block";

}else{

product.style.display="none";

}

});

});

// Back To Top Button

const topBtn = document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.bottom="25px";
topBtn.style.right="25px";
topBtn.style.padding="12px 18px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#2563eb";
topBtn.style.color="#fff";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.fontSize="18px";

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// Scroll Animation

const cards=document.querySelectorAll(".product-card,.category-card,.review-card,.why-card");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(40px)";
card.style.transition="0.6s";

observer.observe(card);

});