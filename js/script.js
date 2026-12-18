const button = document.getElementById("button");
let interval = null;

if (!button) {
    throw new Error("Button element not found!");
}

function initSimulation () {
    checkInterval();

    button.addEventListener("click", () => {
        changeTrafficLights();
        checkInterval();
    });
}

initSimulation();    

function checkInterval() {
    if (interval !== null) {
        clearInterval(interval);
    }

    interval = setInterval(() => {
        changeTrafficLights();
    }, 10000);
}

function changeTrafficLights() {
    const classes = ["btn-danger", "btn-warning", "btn-success"];

    const currentIndex = classes.findIndex(className =>
        button.classList.contains(className)
    );

    button.classList.remove(classes[currentIndex]);
    button.classList.add(classes[(currentIndex + 1) % classes.length]);
}