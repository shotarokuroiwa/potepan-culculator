const button = document.querySelectorAll('.btn');
const input = document.getElementsByClassName('display')[0];

input.value = '0';

button.forEach((btn) => {
    btn.addEventListener('click', () => {
        const value = btn.dataset.value;
        const last = input.value.slice(-1);
        const operator = ['+', '-', '*', '/', '.'];

        if (value === 'AC') {
            input.value = '0';
            return;
        } 
        
        if (value === '=') {
            input.value = eval(input.value);
            return;
        }
        
        if (input.value === '0') {

            if (value === '00') {
                return;
            }

            if (value === '.') {
                input.value = '0.';
                return;
            }

            if (!operator.includes(value)) {
                input.value = value;
                return;
            }
        }

        if (operator.includes(last) && operator.includes(value)){
            return;
        }

        input.value += value;
     });
});