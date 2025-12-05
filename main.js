const button = document.querySelectorAll('.btn');
const input = document.getElementsByClassName('display')[0];

input.value = '0';

button.forEach((btn) => {
    btn.addEventListener('click', () => {
        const value = btn.dataset.value;
        
        if (value === 'AC') {
            input.value = '0';
            return;
        } 
        if (value === '=') {
            input.value = eval(input.value);
            return;
        }
        
        if (input.value === '0') {
            input.value = value;
        }
        else {
        input.value += value;
        }
     })
});