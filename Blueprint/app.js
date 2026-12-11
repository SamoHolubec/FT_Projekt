const page = document.body.dataset.page
const content = document.getElementById('content')
let games = []

async function loadGames() {
  const response = await fetch('data.json')
  const data = await response.json()
  games = data.games
  for (const game of games) {
    game.list = localStorage.getItem('game' + game.id) || game.list
  }
  render()
}

function moveGame(id, list) {
  for (const game of games) {
    if (game.id === id) {
      game.list = list
      localStorage.setItem('game' + id, list)
    }
  }
  render()
}

function gameCard(game, info, buttons) {
  let tags = ''
  for (const tag of game.tags) {
    tags += `<span class="tag">${tag}</span>`
  }
  return `
    <article class="card">
      <img src="images/${game.image}" alt="${game.name}">
      <div class="card-body">
        <h2>${game.name}</h2>
        <p class="rating">★ ${game.rating}</p>
        <p>${game.description}</p>
        <div class="tags">${tags}</div>
        <p class="info">${info}</p>
        <div class="actions">${buttons}</div>
      </div>
    </article>`
}

function showGrid(cards, emptyText) {
  content.innerHTML = cards ? `<div class="grid">${cards}</div>` : `<p>${emptyText}</p>`
}

function showLibrary() {
  let cards = ''
  for (const game of games) {
    if (game.list === 'library') {
      cards += gameCard(game, `${game.hours} h played, ${game.status.toLowerCase()}`,
        `<button class="secondary" onclick="moveGame(${game.id}, 'store')">Remove</button>`)
    }
  }
  showGrid(cards, 'Your library is empty. Add games from the store.')
}

function showStore() {
  let cards = ''
  for (const game of games) {
    if (game.list !== 'library') {
      let button = `<button onclick="moveGame(${game.id}, 'wishlist')">+ Wishlist</button>`
      if (game.list === 'wishlist') {
        button = '<button disabled>In wishlist</button>'
      }
      cards += gameCard(game, `€${game.price}`, button)
    }
  }
  showGrid(cards, 'You own every game in the store.')
}

function showWishlist() {
  let cards = ''
  for (const game of games) {
    if (game.list === 'wishlist') {
      cards += gameCard(game, `€${game.price}`,
        `<button onclick="moveGame(${game.id}, 'library')">Buy</button>
         <button class="secondary" onclick="moveGame(${game.id}, 'store')">Remove</button>`)
    }
  }
  showGrid(cards, 'Your wishlist is empty. Add games from the store.')
}

function showStatistics() {
  let owned = 0
  let completed = 0
  let hours = 0
  let ratings = 0
  let wishlistPrice = 0
  let mostHours = 1
  for (const game of games) {
    if (game.list === 'library') {
      owned++
      hours += game.hours
      ratings += game.rating
      if (game.status === 'Completed') completed++
      if (game.hours > mostHours) mostHours = game.hours
    }
    if (game.list === 'wishlist') wishlistPrice += game.price
  }

  let bars = ''
  for (const game of games) {
    if (game.list === 'library') {
      bars += `
        <div class="bar-row">
          <span>${game.name}, ${game.hours} h</span>
          <div class="bar" style="width: ${game.hours / mostHours * 100}%"></div>
        </div>`
    }
  }

  const average = owned ? (ratings / owned).toFixed(1) : '0'

  content.innerHTML = `
    <div class="stats">
      <div><strong>${owned}</strong>Games owned</div>
      <div><strong>${completed}</strong>Completed</div>
      <div><strong>${hours}</strong>Hours played</div>
      <div><strong>${average}</strong>Average rating</div>
      <div><strong>€${wishlistPrice.toFixed(2)}</strong>Wishlist value</div>
    </div>
    <h2>Hours per game</h2>
    ${bars}`
}

function render() {
  if (page === 'library') showLibrary()
  if (page === 'store') showStore()
  if (page === 'wishlist') showWishlist()
  if (page === 'statistics') showStatistics()
}

document.querySelector(`[data-link="${page}"]`).classList.add('active')
loadGames().catch(() => {
  content.textContent = 'Could not load data.json. Open this site with Live Server instead of double-clicking the file.'
})
