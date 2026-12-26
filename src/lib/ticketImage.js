import { PLAN_STEPS } from './content'

// Dessine le ticket en PNG pour qu'il puisse être gardé ou partagé.
export async function ticketImage({ creator, partner, details, theme }) {
  await Promise.all([
    document.fonts.load('80px Gloock'),
    document.fonts.load('44px "Alegreya Sans"'),
    document.fonts.load('80px "La Belle Aurore"'),
  ])
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350
  const context = canvas.getContext('2d')
  const fit = (value, font, size, maxWidth) => {
    let current = size
    do {
      context.font = font.replace('SIZE', `${current}px`)
      current -= 2
    } while (context.measureText(value).width > maxWidth && current > 24)
  }

  context.fillStyle = theme.ground
  context.fillRect(0, 0, 1080, 1350)
  context.fillStyle = '#fffaf1'
  context.beginPath()
  context.roundRect(90, 110, 900, 1130, 28)
  context.fill()
  context.fillStyle = theme.ground
  for (const x of [90, 990]) {
    context.beginPath()
    context.arc(x, 480, 34, 0, Math.PI * 2)
    context.fill()
  }
  context.strokeStyle = theme.accent
  context.lineWidth = 4
  context.setLineDash([4, 18])
  context.lineCap = 'round'
  context.beginPath()
  context.moveTo(150, 480)
  context.lineTo(930, 480)
  context.stroke()

  context.textAlign = 'center'
  context.fillStyle = '#3a1a1c'
  context.font = '40px "Alegreya Sans"'
  context.fillText('Bon pour un moment ensemble', 540, 220)
  context.fillStyle = theme.accent
  const names = `${creator} & ${partner}`
  fit(names, 'SIZE Gloock', 104, 780)
  context.fillText(names, 540, 365)

  context.textAlign = 'left'
  PLAN_STEPS.forEach(({ answer, label }, index) => {
    const y = 590 + index * 138
    context.fillStyle = '#7a5552'
    context.font = '36px "Alegreya Sans"'
    context.fillText(label, 170, y)
    context.fillStyle = '#3a1a1c'
    fit(details[answer], 'SIZE Gloock', 54, 740)
    context.fillText(details[answer], 170, y + 60)
  })
  context.textAlign = 'center'
  context.fillStyle = theme.accent
  context.font = '66px "La Belle Aurore"'
  context.fillText('J’ai hâte !', 540, 1190)
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Image impossible à créer'))), 'image/png')
  })
}

export async function saveTicket(ticket) {
  const file = new File([await ticketImage(ticket)], 'notre-rendez-vous.png', { type: 'image/png' })
  if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file] })
    return
  }
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
