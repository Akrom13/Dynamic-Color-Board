const board = document.querySelector('#board')
const colors = ['#ff6b6b', '#a55eea', '#4dabf7', '#ffa94d', '#51cf66',
    '#ff922b', '#845ef7', '#1e90ff', '#ff4757', '#2ed573']
const SQUARES_NUMBER = 600

for (let i = 0; i < SQUARES_NUMBER; i++) {
    const square = document.createElement('div')
    square.classList.add('square')

    // square.addEventListener('mouseover', () => setColor(square))
    // square.addEventListener('mouseleave', () => removeColor(square))

    square.addEventListener('mouseover', setColor)// второй вариант
    square.addEventListener('mouseleave', removeColor)// второй вариант

    board.append(square)
}

// function setColor(element) {
//     const color = getRandomColor()
//     element.style.backgroundColor = color
//     element.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`
// }

// function removeColor(element) {
//     element.style.backgroundColor = '#1d1d1d'
//     element.style.boxShadow = `0 0 2px #000`
// }

function setColor(event) {
    const element = event.target
    const color = getRandomColor()
    element.style.backgroundColor = color
    element.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`
    element.style.transition = 'background-color 0s, box-shadow 0s'
}// второй вариант

function removeColor(event) {
    const element = event.target
    element.style.backgroundColor = '#1d1d1d'
    element.style.boxShadow = `0 0 2px #000`
    element.style.transition = 'background-color 2s ease, box-shadow 2s ease'
}// второй вариант

function getRandomColor() {
    // const index = Math.floor(Math.random() * colors.length)
    // return colors[index]
    return colors[Math.floor(Math.random() * colors.length)] // второй вариант
}