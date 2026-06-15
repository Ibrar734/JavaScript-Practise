const form = document.querySelector('form');
form.addEventListener('submit', function(e){
    e.preventDefault();

    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const results = document.querySelector('#results');

    if(height === '' || isNaN(height) || height <= 0){
        results.innerHTML='please provide a valid height';
    }
    else if(weight === '' || isNaN(weight) || weight <= 0){
        results.innerHTML='please provide a valid weight';
    } else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        results.innerHTML = `Your BMI is ${bmi}`;

        if(bmi < 18.6){
            results.innerHTML += `<br/>You are underweight`;
        } else if(bmi >= 18.6 && bmi <= 24.9){
            results.innerHTML += `<br/>You are in the normal range`;
        } else {
            results.innerHTML += `<br/>You are overweight`;
        }
    }

});