const apiBase = 'https://rickandmortyapi.com/api/character';
const cardsEl = document.getElementById('cards');
const statusEl = document.getElementById('status');
const searchInput = document.getElementById('search');
const loadMoreBtn = document.getElementById('loadMore');

let nextUrl = apiBase;
let query = '';

async function fetchCharacters(url) {
  try {
    statusEl.textContent = 'Carregando...';
    const res = await fetch(url);
    if (!res.ok) throw new Error('Erro na requisição: ' + res.status);
    const data = await res.json();
    nextUrl = data.info.next;
    renderCharacters(data.results);
    statusEl.textContent = '';
  } catch (err) {
    statusEl.textContent = 'Erro: ' + err.message;
    console.error(err);
  }
}

function clearCards(){ cardsEl.innerHTML = ''; }

function renderCharacters(list){
  for (const p of list){
    const card = document.createElement('article');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = p.image;
    img.alt = p.name + ' - foto';
    card.appendChild(img);

    const meta = document.createElement('div');
    meta.className = 'meta';

    const h3 = document.createElement('h3');
    h3.textContent = p.name;
    meta.appendChild(h3);

    const badges = document.createElement('div');
    badges.className = 'badges';

    const status = document.createElement('span');
    status.className = 'badge';
    status.textContent = 'Status: ' + p.status;
    badges.appendChild(status);

    const species = document.createElement('span');
    species.className = 'badge';
    species.textContent = 'Espécie: ' + p.species;
    badges.appendChild(species);

    const gender = document.createElement('span');
    gender.className = 'badge';
    gender.textContent = 'Gênero: ' + p.gender;
    badges.appendChild(gender);

    meta.appendChild(badges);
    card.appendChild(meta);

    // append dynamically to the DOM
    cardsEl.appendChild(card);
  }
}

// search handler
let searchTimeout = null;
searchInput.addEventListener('input', (e)=>{
  const val = e.target.value.trim();
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(()=>{
    query = val;
    if (!query){ clearCards(); nextUrl = apiBase; fetchCharacters(nextUrl); return; }
    const url = apiBase + '?name=' + encodeURIComponent(query);
    clearCards();
    fetchCharacters(url);
  }, 500);
});

// load more handler
loadMoreBtn.addEventListener('click', ()=>{
  if (!nextUrl) return;
  // if a query is active, Rick API uses page param; nextUrl already contains it
  fetchCharacters(nextUrl);
});

// initial load
fetchCharacters(nextUrl);
