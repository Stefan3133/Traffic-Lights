function initSimulation() {
    const button = document.getElementById("button");
    let interval = null;

    if (!button) {
        throw new Error("Button element not found!");
    }

    checkInterval();

    button.addEventListener("click", () => {
        changeTrafficLights();
        checkInterval();
    });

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

        for (let i = 0; i < classes.length; i++) {
            if (button.classList.contains(classes[i])) {
                button.classList.remove(classes[i]);
                button.classList.add(classes[(i + 1) % classes.length]);
                break;
            }
        }
    }
}

initSimulation();