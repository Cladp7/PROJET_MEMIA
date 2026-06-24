import './style.css'
import { generateMemeVariants } from './generator.js'

const appElement = document.querySelector('#app')

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function splitVariantText(variantText) {
  const words = variantText.trim().split(/\s+/)

  if (words.length <= 1) {
    return {
      topText: variantText.trim(),
      bottomText: ''
    }
  }

  const splitIndex = Math.ceil(words.length / 2)

  return {
    topText: words.slice(0, splitIndex).join(' '),
    bottomText: words.slice(splitIndex).join(' ')
  }
}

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
  const escapedTone = escapeHtml(variant.tone)
  const escapedText = escapeHtml(variant.text)

  return `
    <button type="button" class="variant-card" data-tone="${variant.tone}" data-text="${encodeURIComponent(variant.text)}">
      <h2>${escapedTone}</h2>
      <p>${escapedText}</p>
    </button>
  `
}

function renderEditorView(selectedVariant, variants) {
  const { topText, bottomText } = splitVariantText(selectedVariant.text)
  const escapedTone = escapeHtml(selectedVariant.tone)
  const escapedTopText = escapeHtml(topText)
  const escapedBottomText = escapeHtml(bottomText)

  appElement.innerHTML = `
  <main class="home">
    <header class="hero">
      <h1>memIA</h1>
      <p>Modifie ton texte avant la mise en forme.</p>
    </header>

    <p class="editor-tone">Ton choisi : ${escapedTone}</p>

    <div class="input-group">
      <label for="topTextInput">Texte du haut</label>
      <textarea id="topTextInput" name="topTextInput" rows="3">${escapedTopText}</textarea>
    </div>

    <div class="input-group">
      <label for="bottomTextInput">Texte du bas</label>
      <textarea id="bottomTextInput" name="bottomTextInput" rows="3">${escapedBottomText}</textarea>
    </div>

    <div class="actions-row">
      <button id="backToVariantsButton" type="button" class="secondary-button">Retour aux variantes</button>
      <button id="restartButton" type="button" class="secondary-button">Nouvelle situation</button>
    </div>
  </main>
  `

  const backToVariantsButton = document.querySelector('#backToVariantsButton')
  const restartButton = document.querySelector('#restartButton')

  backToVariantsButton.addEventListener('click', () => {
    renderVariantsView(variants)
  })

  restartButton.addEventListener('click', () => {
    renderInputView()
  })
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
  const variantCards = document.querySelectorAll('.variant-card')

  backButton.addEventListener('click', () => {
    renderInputView()
  })

  variantCards.forEach((card) => {
    card.addEventListener('click', () => {
      const tone = card.dataset.tone
      const text = decodeURIComponent(card.dataset.text)

      renderEditorView({ tone, text }, variants)
    })
  })
}

renderInputView()
