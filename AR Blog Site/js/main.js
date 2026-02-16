const posts = [
  {title:"নমুনা পোস্ট",category:"প্রযুক্তি",date:"2026-02-09",content:"এটি AR Blog-এর একটি নমুনা পোস্ট। বাংলা লেখা সমর্থিত।"}
];

const postList = document.getElementById('post-list');
const searchInput = document.getElementById('search');
const categoryButtons = document.querySelectorAll('#category-bar button');

function renderPosts(filterCategory = 'সব', filterText = '') {
  postList.innerHTML = '';
  let filtered = posts.filter(p => 
    (filterCategory === 'সব' || p.category === filterCategory) &&
    (p.title.includes(filterText) || p.category.includes(filterText))
  );
  filtered.forEach(p=>{
    let div = document.createElement('div');
    div.className = 'post-card';
    div.innerHTML = `<h2>${p.title}</h2><p>${p.content.substring(0,150)}...</p><span>${p.category} | ${p.date}</span>`;
    postList.appendChild(div);
  });
}
renderPosts();

searchInput.addEventListener('input', ()=>renderPosts('সব', searchInput.value));
categoryButtons.forEach(btn=>{
  btn.addEventListener('click',()=>renderPosts(btn.dataset.category, searchInput.value));
});

// Theme toggle
const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('click',()=>{
  document.body.classList.toggle('dark');
});