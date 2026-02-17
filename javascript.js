// Country to flag code mapping
const countryList = {
    USD: "US",
    INR: "IN",
    EUR: "DE",
    GBP: "GB",
    JPY: "JP",
    AUD: "AU",
    CAD: "CA"
};

// API endpoint for exchange rates
const API_URL = "https://api.exchangerate-api.com/v4/latest";

// Get DOM elements
const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const exchangeRate = document.getElementById("exchangeRate");
const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");

// Event listeners for currency change
fromCurrency.addEventListener("change", () => {
    updateFromFlag();
    convertCurrency();
});

toCurrency.addEventListener("change", () => {
    updateToFlag();
    convertCurrency();
});

amount.addEventListener("input", convertCurrency);
convertBtn.addEventListener("click", convertCurrency);

// Update the from currency flag
function updateFromFlag() {
    const code = fromCurrency.value;
    fromFlag.src = `https://flagsapi.com/${countryList[code]}/flat/64.png`;
}

// Update the to currency flag
function updateToFlag() {
    const code = toCurrency.value;
    toFlag.src = `https://flagsapi.com/${countryList[code]}/flat/64.png`;
}

// Perform currency conversion via API
async function convertCurrency() {
    // Get the amount from input
    let amountVal = parseFloat(amount.value);
    
    // Validate amount
    if (isNaN(amountVal) || amountVal <= 0) {
        exchangeRate.innerText = "Please enter a valid amount";
        return;
    }

    // Get selected currencies
    const from = fromCurrency.value;
    const to = toCurrency.value;

    try {
        // Show loading state
        exchangeRate.innerText = "Loading...";

        // Fetch exchange rates from API
        const response = await fetch(`${API_URL}/${from}`);
        
        // Check if response is ok
        if (!response.ok) {
            throw new Error("Failed to fetch exchange rates");
        }

        // Parse JSON response
        const data = await response.json();
        
        // Get exchange rate for target currency
        if (!data.rates[to]) {
            throw new Error("Currency not found");
        }

        const rate = data.rates[to];
        const convertedAmount = (amountVal * rate).toFixed(2);
        const singleRate = rate.toFixed(4);
        
        // Display result from API
        exchangeRate.innerText = `${amountVal} ${from} = ${convertedAmount} ${to} (Rate: 1 ${from} = ${singleRate} ${to})`;
        
    } catch (error) {
        console.error("Error fetching from API:", error);
        exchangeRate.innerText = "⚠️ API Error: Unable to fetch exchange rates. Please try again!";
    }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    updateFromFlag();
    updateToFlag();
    convertCurrency();
});
