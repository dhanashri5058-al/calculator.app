var screen = document.querySelector('.container .screen p')
var buttons = document.querySelectorAll('.container .button-container button')

buttons.forEach((btn) => {
    btn.addEventListener('click', () => {

        if (btn.innerHTML === 'C') {
            screen.innerHTML = '0'
            return;
        }

        if (btn.innerHTML === '=') {
            let result = eval(screen.innerHTML)
            screen.innerHTML = Number.isInteger(result) ? result : result.toFixed(4)
            return;
        }

        screen.innerHTML = screen.innerHTML === '0' ? btn.innerHTML  : screen.innerHTML + btn.innerHTML
    })
})