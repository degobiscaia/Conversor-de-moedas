const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const amount = document.getElementById('amount');
const form = document.getElementById('converter_currency');
const convertedAmount = document.getElementById('convertedAmount');
const convertFrom = document.getElementsByClassName('.convertFrom');
const loading = document.querySelector('.loading')
const btn_convert = document.getElementById('btn_convert');
const result = document.querySelector('.result');
const info = document.querySelector('.info');
const error = document.querySelector('.error');


const apiUrl = 'https://v6.exchangerate-api.com/v6/294fe31e4cca6a3ba585cdfe/latest/';


async function convertMoney(){
    
    btn_convert.style.display = 'none';
    loading.style.display = 'flex';
    
    try{
        const response = await fetch(apiUrl + fromCurrency.value)
        const data = await response.json()
        const rate = data.conversion_rates[toCurrency.value]
        const convertedValue = (amount.value * rate).toFixed(2)
        convertedAmount.value = convertedValue
        result.style.display = 'block'
        result.innerHTML = `
         <div class = "result_end">
             ${amount.value} ${fromCurrency.value} = ${convertedAmount.value} ${toCurrency.value}
         </div>
         <div class = "tax">
             Taxa: 1 ${fromCurrency.value} = ${rate} ${toCurrency.value}
         </div>
        `
        info.style.display = 'flex';
    }
    catch(error){
        error.style.display = 'flex';
    }
    loading.style.display = 'none';
    btn_convert.style.display = 'flex';
}


form.addEventListener("submit", function(event){
    event.preventDefault()
});

