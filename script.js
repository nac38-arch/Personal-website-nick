
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
function calculate(operator) {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let resultBubble = document.getElementById("resultBubble");

    if (num1 === "" || num2 === "") {
        resultBubble.innerHTML = "Enter numbers";
        return;
    }

    num1 = Number(num1);
    num2 = Number(num2);

    let result;

    switch(operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                resultBubble.innerHTML = "Cannot divide by 0";
                return;
            }
            result = num1 / num2;
            break;
    }

    resultBubble.innerHTML = result;
}

function clearCalc() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("resultBubble").innerHTML = "0";
}
async function searchNews() {
    let query = document.getElementById("search").value;

    let url = `https://api.nytimes.com/svc/search/v2/articlesearch.json?q=${query}&api-key=2SG6tA2eBALAAu8zCKOJIV43nBLCzsBt13DGSIpYhej07QXe`;

    let response = await fetch(url);
    let data = await response.json();

    let articlesDiv = document.getElementById("articles");
    articlesDiv.innerHTML = "";

    data.response.docs.slice(0,5).forEach(article => {
        let div = document.createElement("div");

        div.innerHTML = `
            <h3>${article.headline.main}</h3>
            <p>${article.abstract}</p>
            <a href="${article.web_url}" target="_blank">Read more</a>
            <hr>
        `;

        articlesDiv.appendChild(div);
    });
}