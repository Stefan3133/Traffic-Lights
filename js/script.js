const button = document.getElementById("button");
let interval;

if (!button) {
    throw new Error("Button element not found!");
}

button.addEventListener("click", () => {
    changeTrafficLights();
    checkInterval();
});

checkInterval();

function checkInterval() {
    if (interval !== undefined && interval !== null) {
        clearInterval(interval);
        interval = null;
    }

    interval = setInterval(() => {
        changeTrafficLights();
    } , 10000);
}

function changeTrafficLights() {
    if(button.classList.contains("btn-danger")) {
        button.classList.remove("btn-danger");
        button.classList.add("btn-warning");
    } else if (button.classList.contains("btn-warning")) {
        button.classList.remove("btn-warning");
        button.classList.add("btn-success");
    } else if (button.classList.contains("btn-success")) {
        button.classList.remove("btn-success");
        button.classList.add("btn-danger");
    }
}