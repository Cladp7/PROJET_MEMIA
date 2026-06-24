import './style.css'

document.querySelector('#app').innerHTML = `
<main class="home">
  <header class="hero">
    <h1>memIA</h1>
    <p>Balance ta situation, on te sort des idees de memes.</p>
  </header>

  <div class="input-group">
    <label for="situationInput">Raconte ta situation</label>
    <textarea
      id="situationInput"
      name="situationInput"
      rows="6"
      placeholder="Exemple : Mon pote dit j'arrive dans 5 min... alors qu'il est encore chez lui."
    ></textarea>
  </div>

  <button id="generateButton" type="button">Genere mes memes</button>
</main>
`

const situationInput = document.querySelector('#situationInput')
const generateButton = document.querySelector('#generateButton')

generateButton.addEventListener('click', () => {
  console.log('User input:', situationInput.value)
})
