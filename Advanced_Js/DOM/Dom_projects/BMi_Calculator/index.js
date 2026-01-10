const w = document.getElementById('weight');
const h = document.getElementById('height');
const form = document.querySelector('form');
const results = document.getElementById('results');


form.addEventListener('submit', (e) => {
    e.preventDefault(); // prevent form from submitting if inside a form

    let weight = parseFloat(w.value);
    let height = parseFloat(h.value);

    if (!weight || !height) {
        alert("Please enter valid weight and height.");
        return;
    }

    const bmi = weight / ((height * height)/10000).toFixed(2);
    console.log(bmi);
    results.innerHTML=`<spam>${bmi}</spam`
    
   
});
