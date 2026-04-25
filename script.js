const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const amount = document.getElementById("amount");
const form = document.getElementById("coverter-form");

async function fetchCurrencies() {
    try {
        const response = await fetch("https://api.exchangerate-api.com/v4/latest/USD");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        const currencyOptions = Object.keys(data.rates);

        currencyOptions.forEach((currency) => {
            const option1 = document.createElement("option");
            option1.value = currency;
            option1.textContent = currency;
            fromCurrency.appendChild(option1);

            const option2 = document.createElement("option");
            option2.value = currency;
            option2.textContent = currency;
            toCurrency.appendChild(option2);
        });

        fromCurrency.value = "USD";
        toCurrency.value = "INR";
    } catch (error) {
        console.error("Failed to load currencies:", error);
    }
}

async function currencyConvert(event) {
    try {
        event.preventDefault();

        if (amount.value.trim() === "") return;

        if (Number(amount.value) <= 0) {
            alert("Not Valid");
            return;
        }

        const from = fromCurrency.value;
        const to = toCurrency.value;

        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        const val = data.rates[to];

        amount.value = val * Number(amount.value);
    } catch (err) {
        console.error("Failed to convert currencies:", err);
    }
}


fetchCurrencies();
form.addEventListener("submit", currencyConvert);
