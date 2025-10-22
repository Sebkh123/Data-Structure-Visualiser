// stack.js

function renderStack(container) {
    // internal data
    let stack = [];

    // create UI with embedded styles
    container.innerHTML = `

    <h2>Stack Visualiser</h2>
    <div class="stack-controls">
      <input id="stack-input" type="text" placeholder="Enter value">
      <button id="push-btn">Push</button>
      <button id="pop-btn">Pop</button>
      <button id="clear-btn">Clear</button>
    </div>
    <div id="stack-display" class="stack-display"></div>
  `;

    const input = document.getElementById("stack-input");
    const display = document.getElementById("stack-display");

    // Constants
    const MAX_STACK_SIZE = 10;

    // update visual display
    function updateDisplay() {
        display.innerHTML = "";

        // Show stack size indicator
        const sizeIndicator = document.createElement("div");
        sizeIndicator.className = "stack-info";
        sizeIndicator.textContent = `Size: ${stack.length}/${MAX_STACK_SIZE}`;
        sizeIndicator.style.marginBottom = "10px";
        display.appendChild(sizeIndicator);

        // Show stack elements
        for (let i = stack.length - 1; i >= 0; i--) {
            const item = document.createElement("div");
            item.className = "stack-item";

            // Highlight the top element
            if (i === stack.length - 1 && stack.length > 0) {
                item.className += " stack-top";
                item.style.backgroundColor = "#ffcc00";
                item.style.fontWeight = "bold";
                item.textContent = stack[i] + " (TOP)";
            } else {
                item.textContent = stack[i];
            }

            display.appendChild(item);
        }

        // Show empty stack message if needed
        if (stack.length === 0) {
            const emptyMsg = document.createElement("div");
            emptyMsg.className = "stack-empty";
            emptyMsg.textContent = "Stack is empty";
            emptyMsg.style.fontStyle = "italic";
            emptyMsg.style.color = "#888";
            display.appendChild(emptyMsg);
        }
    }

    // event listeners
    document.getElementById("push-btn").addEventListener("click", () => {
        const value = input.value.trim();
        if (value !== "") {
            if (stack.length < MAX_STACK_SIZE) {
                stack.push(value);
                input.value = "";
                updateDisplay();

                // Show feedback
                const feedback = document.createElement("div");
                feedback.className = "operation-feedback";
                feedback.textContent = `Pushed: ${value}`;
                feedback.style.color = "green";
                display.appendChild(feedback);
                setTimeout(() => {
                    display.removeChild(feedback);
                }, 2000);
            } else {
                // Show error message when stack is full
                const error = document.createElement("div");
                error.className = "operation-feedback";
                error.textContent = `Error: Stack overflow! Maximum size (${MAX_STACK_SIZE}) reached.`;
                error.style.color = "red";
                display.appendChild(error);
                setTimeout(() => {
                    display.removeChild(error);
                }, 2000);
            }
        }
    });

    document.getElementById("pop-btn").addEventListener("click", () => {
        if (stack.length > 0) {
            const poppedValue = stack.pop();
            updateDisplay();
            // Show feedback
            const feedback = document.createElement("div");
            feedback.className = "operation-feedback";
            feedback.textContent = `Popped: ${poppedValue}`;
            feedback.style.color = "green";
            display.appendChild(feedback);
            setTimeout(() => {
                display.removeChild(feedback);
            }, 2000);
        } else {
            // Show error message when trying to pop from empty stack
            const error = document.createElement("div");
            error.className = "operation-feedback";
            error.textContent = "Error: Cannot pop from an empty stack!";
            error.style.color = "red";
            display.appendChild(error);
            setTimeout(() => {
                display.removeChild(error);
            }, 2000);
        }
    });

    document.getElementById("clear-btn").addEventListener("click", () => {
        if (stack.length > 0) {
            const previousSize = stack.length;
            stack = [];
            updateDisplay();

            // Show feedback
            const feedback = document.createElement("div");
            feedback.className = "operation-feedback";
            feedback.textContent = `Cleared ${previousSize} elements from the stack`;
            feedback.style.color = "blue";
            display.appendChild(feedback);
            setTimeout(() => {
                display.removeChild(feedback);
            }, 2000);
        } else {
            // Show message when clearing an empty stack
            const message = document.createElement("div");
            message.className = "operation-feedback";
            message.textContent = "Stack is already empty";
            message.style.color = "#888";
            display.appendChild(message);
            setTimeout(() => {
                display.removeChild(message);
            }, 2000);
        }
    });

    // return object to work with main.js if needed
    return {
        reset: () => { 
            if (stack.length > 0) {
                const previousSize = stack.length;
                stack = []; 
                updateDisplay();

                // Show feedback
                const feedback = document.createElement("div");
                feedback.className = "operation-feedback";
                feedback.textContent = `Reset: Cleared ${previousSize} elements from the stack`;
                feedback.style.color = "blue";
                display.appendChild(feedback);
                setTimeout(() => {
                    display.removeChild(feedback);
                }, 2000);
            } else {
                updateDisplay();
            }
        },
        cleanup: () => {
            // Remove any feedback messages that might be showing
            const feedbacks = document.querySelectorAll(".operation-feedback");
            feedbacks.forEach(el => el.remove());
        },
        setSpeed: () => {} // not used yet, placeholder
    };
}
