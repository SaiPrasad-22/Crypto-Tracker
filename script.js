let API_URL = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

let coins = [];
let shownCoins = [];

let tableBody = document.getElementById("crypto-table").getElementsByTagName("tbody")[0];
let searchInput = document.getElementById("search-input");
let searchBtn = document.getElementById("search-btn");
let sortMktCapBtn = document.getElementById("sort-mktcap-btn");
let sortPercentageBtn = document.getElementById("sort-percentage-btn");

function renderTable(arr) {
    tableBody.innerHTML = "";
    for (let i = 0; i < arr.length; i++) {
        let row = document.createElement("tr");

        let tdName = document.createElement("td");
        let img = document.createElement("img");
        img.src = arr[i].image;
        tdName.appendChild(img);
        let text = document.createTextNode(arr[i].name);
        tdName.appendChild(text);
        row.appendChild(tdName);

        let tdSymbol = document.createElement("td");
        tdSymbol.textContent = arr[i].symbol.toUpperCase();
        row.appendChild(tdSymbol);

        let tdPrice = document.createElement("td");
        tdPrice.textContent = "$" + arr[i].current_price;
        row.appendChild(tdPrice);

        let tdVolume = document.createElement("td");
        tdVolume.textContent = "$" + arr[i].total_volume;
        row.appendChild(tdVolume);

        let tdChange = document.createElement("td");
        if (arr[i].price_change_percentage_24h >= 0) {
            tdChange.style.color = "green";
        } else {
            tdChange.style.color = "red";
        }
        let percentValue = arr[i].price_change_percentage_24h;
        if (typeof percentValue === "number") {
            tdChange.textContent = percentValue.toFixed(2) + "%";
        } else {
            tdChange.textContent = "0.00%";
        }
        row.appendChild(tdChange);

        let tdCap = document.createElement("td");
        tdCap.textContent = "$" + arr[i].market_cap;
        row.appendChild(tdCap);

        tableBody.appendChild(row);
    }
}

function fetchData() {
    fetch(API_URL)
        .then(function(response){
            return response.json();
        })
        .then(function(data){
            let cleanData = [];
            for (let i = 0; i < data.length; i++) {
                let obj = {};
                obj.name = data[i].name;
                obj.symbol = data[i].symbol;
                obj.image = data[i].image;
                obj.current_price = data[i].current_price;
                obj.total_volume = data[i].total_volume;
                obj.price_change_percentage_24h = data[i].price_change_percentage_24h;
                obj.market_cap = data[i].market_cap;
                cleanData.push(obj);
            }
            coins = cleanData;
            shownCoins = [];
            for(let j = 0; j < coins.length; j++) {
                shownCoins.push(coins[j]);
            }
            renderTable(shownCoins);
        })
        .catch(function(error){
            tableBody.innerHTML = "<tr><td colspan='6'>Could not fetch data</td></tr>";
            console.log(error);
        });
}

function searchCoins() {
    let val = searchInput.value.toLowerCase();
    let searchResults = [];
    for (let i = 0; i < coins.length; i++) {
        let cname = coins[i].name.toLowerCase();
        let csymbol = coins[i].symbol.toLowerCase();
        if (cname.indexOf(val) !== -1 || csymbol.indexOf(val) !== -1) {
            searchResults.push(coins[i]);
        }
    }
    shownCoins = [];
    for (let j = 0; j < searchResults.length; j++) {
        shownCoins.push(searchResults[j]);
    }
    renderTable(shownCoins);
}

function sortByMarketCap() {
    for (let i = 0; i < shownCoins.length - 1; i++) {
        for (let j = 0; j < shownCoins.length - i - 1; j++) {
            if (shownCoins[j].market_cap < shownCoins[j+1].market_cap) {
                let temp = shownCoins[j];
                shownCoins[j] = shownCoins[j+1];
                shownCoins[j+1] = temp;
            }
        }
    }
    renderTable(shownCoins);
}

function sortByPercentage() {
    for (let i = 0; i < shownCoins.length - 1; i++) {
        for (let j = 0; j < shownCoins.length - i - 1; j++) {
            if ((shownCoins[j].price_change_percentage_24h || 0) < (shownCoins[j+1].price_change_percentage_24h || 0)) {
                let temp = shownCoins[j];
                shownCoins[j] = shownCoins[j+1];
                shownCoins[j+1] = temp;
            }
        }
    }
    renderTable(shownCoins);
}

searchBtn.addEventListener("click", function(){
    searchCoins();
});
searchInput.addEventListener("keypress", function(event){
    if (event.key === "Enter") {
        searchCoins();
    }
});
sortMktCapBtn.addEventListener("click", function(){
    sortByMarketCap();
});
sortPercentageBtn.addEventListener("click", function(){
    sortByPercentage();
});

fetchData();

    