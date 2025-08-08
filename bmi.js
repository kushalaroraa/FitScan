const form = document.querySelector("form");

form.addEventListener("submit",function(e) {
    e.preventDefault()

    const height= parseFloat(document.querySelector("#height").value)
    const weight= parseFloat(document.querySelector("#weight").value)
    const result= (document.querySelector("#results"))

    const bmi = (weight/(height/100)**2).toFixed(2)

    result.innerHTML= `<span>Your BMI is ${bmi} </span>`;

});