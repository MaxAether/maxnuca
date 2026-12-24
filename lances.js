const video = document.querySelector('video')
const play = document.querySelector('#reproduzir')
const lances = document.querySelectorAll('.escolha a')

function iniciar() {
  video.play().catch(() => {
    video.controls = true
    play.hidden = true
  })
}

play.hidden = false
video.controls = false
play.addEventListener('click', iniciar)
video.addEventListener('play', () => {
  video.controls = true
  play.hidden = true
})
video.addEventListener('ended', () => {
  play.hidden = false
  play.setAttribute('aria-label', 'Rever lance')
})

for (const item of lances) {
  item.addEventListener('click', e => {
    if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey || !video.canPlayType('video/mp4')) return
    e.preventDefault()
    for (const outro of lances) outro.removeAttribute('aria-current')
    item.setAttribute('aria-current', 'true')
    if (video.src !== item.href) {
      video.removeAttribute('poster')
      video.src = item.href
      video.setAttribute('aria-label', item.querySelector('span').innerText)
    }
    video.currentTime = 0
    iniciar()
  })
}
