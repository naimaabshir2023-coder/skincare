import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA8sJcgbPZ_dKFBet5TPiAKRbVr-uvF7vg",
  authDomain: "skincare-application-61386.firebaseapp.com",
  projectId: "skincare-application-61386",
  storageBucket: "skincare-application-61386.firebasestorage.app",
  messagingSenderId: "332913959227",
  appId: "1:332913959227:web:96d75e3445b65306a9971e",
  measurementId: "G-M7XM6ZZ0Q3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
await setPersistence(auth, browserLocalPersistence);

function authErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "An account with this email already exists.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/user-disabled": "This account has been disabled."
  };
  return messages[error.code] || "Authentication failed. Please try again.";
}

const authMessage = document.getElementById("auth-message");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

loginForm?.addEventListener("submit", async event => {
  event.preventDefault();
  const email = loginForm.querySelector('[type="email"]').value.trim();
  const password = loginForm.querySelector('[type="password"]').value;
  const submitButton = loginForm.querySelector("button");
  submitButton.disabled = true;
  authMessage.textContent = "Logging in...";

  try {
    await signInWithEmailAndPassword(auth, email, password);
    authMessage.textContent = "Login successful!";
    window.location.href = "index.html";
  } catch (error) {
    authMessage.textContent = authErrorMessage(error);
  } finally {
    submitButton.disabled = false;
  }
});

registerForm?.addEventListener("submit", async event => {
  event.preventDefault();
  const nameInput = registerForm.querySelector('[name="name"], input[type="text"]');
  const emailInput = registerForm.querySelector('[type="email"]');
  const passwordInput = registerForm.querySelector('[type="password"]');
  const submitButton = registerForm.querySelector("button");
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  submitButton.disabled = true;
  authMessage.textContent = "Creating your account...";

  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    if (name) await updateProfile(credential.user, { displayName: name });
    authMessage.textContent = "Account created successfully!";
    window.location.href = "index.html";
  } catch (error) {
    authMessage.textContent = authErrorMessage(error);
  } finally {
    submitButton.disabled = false;
  }
});

onAuthStateChanged(auth, user => {
  document.querySelectorAll(".account-link").forEach(link => {
    if (user) {
      link.textContent = "Log out";
      link.dataset.authLink = "logout";
      link.href = "#";
    } else {
      link.textContent = "Log in";
      link.dataset.authLink = "login";
      link.href = "login.html";
    }
  });
});

document.addEventListener("click", async event => {
  const accountLink = event.target.closest('[data-auth-link="logout"]');
  if (!accountLink) return;
  event.preventDefault();
  await signOut(auth);
  window.location.href = "index.html";
});

const products = [
 {id:1,name:'Dew Drop Cleanser',category:'Cleanse',price:18,tag:'BESTSELLER',tone:'#e4cbbb',shade:'#f0e7dc'},
 {id:2,name:'Morning Dew Serum',category:'Treat',price:26,tag:'GLOW BOOST',tone:'#d8c5a8',shade:'#eee5d8'},
 {id:3,name:'Cloud Nine Moisturizer',category:'Moisturize',price:22,tag:'DAILY FAVOURITE',tone:'#c9b4a5',shade:'#eee2d9'},
 {id:4,name:'Everyday SPF 30',category:'Protect',price:20,tag:'SUN CARE',tone:'#d6c49b',shade:'#eee9d9'},
 {id:5,name:'Soft Reset Toner',category:'Treat',price:16,tag:'GENTLE CARE',tone:'#d7b9ad',shade:'#f1e3dd'},
 {id:6,name:'Silk Touch Face Oil',category:'Moisturize',price:29,tag:'NOURISH',tone:'#c6aa7c',shade:'#eee4d4'},
 {id:7,name:'Sunday Balm',category:'Moisturize',price:14,tag:'SKIN COMFORT',tone:'#d5c1ad',shade:'#eee8df'},
 {id:8,name:'Fresh Start Gel',category:'Cleanse',price:17,tag:'FRESH FEEL',tone:'#b8c2ad',shade:'#e8ebdf'}
];
const money = n => '$' + n.toFixed(2);
function card(p){return `<article class="product-card"><div class="product-visual" style="background:${p.shade}"><span class="product-tag">${p.tag}</span><div class="product-shape" style="--bottle:${p.tone}"><b>G&G</b><small>${p.name.split(' ').slice(0,2).join('<br>').toUpperCase()}</small></div></div><div class="product-info"><strong>${p.name}</strong><span class="product-price">${money(p.price)}</span></div><div class="product-price">${p.category}</div><button class="add-button" data-add="${p.id}">ADD TO BAG +</button></article>`}
function getCart(){try{return JSON.parse(localStorage.getItem('gg-cart')||'[]')}catch{return []}}
function setCart(cart){localStorage.setItem('gg-cart',JSON.stringify(cart));updateCount()}
function updateCount(){const count=getCart().reduce((sum,item)=>sum+item.qty,0);document.querySelectorAll('#cart-count').forEach(el=>el.textContent=count)}
function renderProducts(target,items){const el=document.getElementById(target);if(el)el.innerHTML=items.map(card).join('')||'<p>No products found. Try another search.</p>'}
function addToCart(id){const cart=getCart();const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});setCart(cart);const button=document.querySelector(`[data-add="${id}"]`);if(button){button.textContent='ADDED ✓';setTimeout(()=>button.textContent='ADD TO BAG +',1200)}}
document.addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add)addToCart(Number(add.dataset.add))});
renderProducts('featured-products',products.slice(0,4));renderProducts('all-products',products);updateCount();
const search=document.getElementById('product-search'),filter=document.getElementById('category-filter');
function filterProducts(){const q=(search?.value||'').toLowerCase(),cat=filter?.value||'all';renderProducts('all-products',products.filter(p=>(cat==='all'||p.category===cat)&&(p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q))))}
search?.addEventListener('input',filterProducts);filter?.addEventListener('change',filterProducts);
document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('.nav')?.classList.toggle('open'));
document.getElementById('newsletter-form')?.addEventListener('submit',e=>{e.preventDefault();document.getElementById('newsletter-message').textContent='Thanks for joining our little community! (Demo form)';e.target.reset()});
document.getElementById('contact-form')?.addEventListener('submit',e=>{e.preventDefault();document.getElementById('contact-message').textContent='Thank you! Your message has been received in this demo.';e.target.reset()});
