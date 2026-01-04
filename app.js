const form = document.getElementById('searchForm');
const input = document.getElementById('wordInput');
const results = document.getElementById('results');
const favorites = document.getElementById('favorites');

// Handle form submission
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const word = input.value.trim();
  if (!word) return;

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!res.ok) throw new Error("Word not found");
    const data = await res.json();
    renderResults(data[0]);
  } catch (err) {
    results.innerHTML = `<p class="error">${err.message}</p>`;
  }
});

// Render results dynamically
function renderResults(entry) {
  results.innerHTML = `
    <h2>${entry.word}</h2>
    <p><strong>Phonetic:</strong> ${entry.phonetic || "N/A"}</p>
    ${entry.phonetics[0]?.audio ? `<button onclick="playAudio('${entry.phonetics[0].audio}')">🔊 Play</button>` : ""}
    <p><strong>Definition:</strong> ${entry.meanings[0].definitions[0].definition}</p>
    <p><strong>Example:</strong> ${entry.meanings[0].definitions[0].example || "N/A"}</p>
    <button onclick="saveFavorite('${entry.word}')">⭐ Save</button>
  `;
}

// Play audio pronunciation
function playAudio(url) {
  new Audio(url).play();
}

// Save word to favorites
function saveFavorite(word) {
  const li = document.createElement('li');
  li.textContent = word;
  li.classList.add("favorite");
  favorites.appendChild(li);
}