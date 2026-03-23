function extractNumbers(str) {
    return str
        .match(/\d/g)
        ?.map(Number)
        || [];
}


console.log(extractNumbers("a1fg5hj6"));

function fibonacciRecursive(a = 0, b = 1) {
    if (a > 144) return;

    console.log(a);

    setTimeout(() => {
        fibonacciRecursive(b, a + b);
    }, 1000);
}


fibonacciRecursive();




async function fetchProductTitles() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const data = await response.json();
        data.forEach(product => console.log(product.title));

    } catch (error) {
        console.error("Ошибка при запросе:", error);
    }
}


fetchProductTitles();


const container = document.getElementById("main-colors");


container.addEventListener("click", (event) => {
    const target = event.target; 

    if (target.tagName === "BUTTON") {
        const color = target.textContent.toLowerCase();
        document.body.style.backgroundColor = color;    
    }
});


const block = document.getElementById("block");
const btn = document.getElementById("toggleBtn");

btn.addEventListener("click", () => {
    if (block.style.display === "none") {
        block.style.display = "block";
    } else {
        block.style.display = "none";
    }
});

