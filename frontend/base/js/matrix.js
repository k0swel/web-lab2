const symbols = "АБВГДЕЁЖЗИЙКЛМНОПРСТУХЦЧШЩЪЫЬЭЮЯ1234567890-=_+!№;%:?*().,";
const fontSize = 8;

const canvas = document.getElementById("matrix-background")
canvas.width = window.innerWidth
canvas.height = window.innerHeight

const ctx = canvas.getContext('2d')
ctx.font = `${fontSize}px monospace`

const columns = Math.floor(canvas.width / (fontSize * 2))

const drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -canvas.height / fontSize))

function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    for (let i = 0; i < drops.length; i++) {
        const randIndex = Math.floor(Math.random() * symbols.length)
        const x = i * fontSize * 2
        const y = drops[i] * fontSize

        ctx.fillStyle = "rgb(180, 255, 200)"
        ctx.fillText(symbols[randIndex], x, y)

        ctx.fillStyle = "rgb(0, 255, 123)"
        ctx.fillText(symbols[Math.floor(Math.random() * symbols.length)], x, y - fontSize)

        if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0
        }

        drops[i]++
    }

    requestAnimationFrame(draw)
}

draw()
