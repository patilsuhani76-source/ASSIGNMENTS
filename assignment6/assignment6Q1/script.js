
let count = 0;

let counter = document.getElementById("counter");

function updateCounter() {

    
    counter.innerHTML = count;

    
    if (count > 0) {
        counter.style.color = "green";
    }
    else if (count < 0) {
        counter.style.color = "red";
    }
    else {
        counter.style.color = "black";
    }

    
    if (count > 0) {
        document.getElementById("positiveValue").innerHTML = count;
    }
    else {
        document.getElementById("positiveValue").innerHTML = 0;
    }

    
    if (count < 0) {
        document.getElementById("negativeValue").innerHTML = count;
    }
    else {
        document.getElementById("negativeValue").innerHTML = 0;
    }

    
    if (count === 0) {
        document.getElementById("zeroValue").innerHTML = 0;
    }
    else {
        document.getElementById("zeroValue").innerHTML = 0;
    }
}

function increment() {
    count++;
    updateCounter();
}

function decrement() {
    count--;
    updateCounter();
}

function reset() {
    count = 0;
    updateCounter();
}
