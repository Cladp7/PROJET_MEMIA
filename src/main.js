import './style.css'
import { generateMemeVariants } from './generator.js'

const appElement = document.querySelector('#app')

function renderInputView(defaultValue = '') {
  appElement.innerHTML = `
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
      >${defaultValue}</textarea>
    </div>

    <button id="generateButton" type="button">Genere mes memes</button>
  </main>
  `

  const situationInput = document.querySelector('#situationInput')
  const generateButton = document.querySelector('#generateButton')

  generateButton.addEventListener('click', () => {
    const variants = generateMemeVariants(situationInput.value)

    if (!variants.length) {
      situationInput.focus()
      return
    }

    renderVariantsView(variants)
  })
}

function createVariantCardMarkup(variant) {
  return `
    <article class="variant-card">
      <h2>${variant.tone}</h2>
      <p>${variant.text}</p>
    </article>
  `
}

function renderVariantsView(variants) {
  const cardsMarkup = variants.map(createVariantCardMarkup).join('')

  appElement.innerHTML = `
  <main class="home">
    <header class="hero">
      <h1>memIA</h1>
      <p>Choisis le ton qui te fait le plus rire.</p>
    </header>

    <section class="variants" aria-label="Variantes de memes">
      ${cardsMarkup}
    </section>

    <button id="backButton" type="button" class="secondary-button">Nouvelle situation</button>
  </main>
  `

  const backButton = document.querySelector('#backButton')

  backButton.addEventListener('click', () => {
    renderInputView()
  })
}

renderInputView()
