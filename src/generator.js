const toneTemplates = {
  absurde: [
    "{situation}, l'univers ouvre un speedrun du chaos.",
    "{situation}... et un pigeon devient manager de la situation.",
    "{situation}, puis la timeline part en mode multivers absurde."
  ],
  ironique: [
    "Bien sur: {situation}. Rien ne peut mal se passer, evidemment.",
    "{situation}. Le plan parfait, calibre pour rater avec style.",
    "{situation}. J'adore quand tout est simple... surtout quand ca ne l'est pas."
  ],
  relatable: [
    "{situation}. Moi aussi, et ca finit toujours pareil.",
    "{situation}. On vit tous le meme episode, sans abonnement premium.",
    "{situation}. Team \"ca m'arrive tout le temps\"."
  ]
}

function pickTemplate(templates, seed) {
  return templates[seed % templates.length]
}

function buildSeed(input, salt) {
  let sum = salt
  for (let index = 0; index < input.length; index += 1) {
    sum += input.charCodeAt(index) * (index + 1)
  }
  return Math.abs(sum)
}

function formatTemplate(template, situation) {
  return template.replace('{situation}', situation)
}

export function generateMemeVariants(situation) {
  const normalizedSituation = situation.trim()

  if (!normalizedSituation) {
    return []
  }

  const toneOrder = ['absurde', 'ironique', 'relatable']

  return toneOrder.map((tone, toneIndex) => {
    const templates = toneTemplates[tone]
    const seed = buildSeed(normalizedSituation, (toneIndex + 1) * 17)
    const template = pickTemplate(templates, seed)

    return {
      tone,
      text: formatTemplate(template, normalizedSituation)
    }
  })
}
