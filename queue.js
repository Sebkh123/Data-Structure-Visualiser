function renderQueue(container){

    let queue = [];


    container.innerHTML = `
    
    <h2> Create queue sequence</h2>
    <div class = "queue-controls">
    <input id ="queue-input" type="text" placeholder="enter a value">
    <button id = "enqueue">Enqueue</button>
    <button id="dequeue"> Dequeue</button> 
    <button id="clear-btn"> Clear </button> 
    </div> 
    <div id="queue-display" class ="queue-display"></div>
    `

   const input =  document.getElementById("queue-input");
   const display = document.getElementById("queue-display")


    function updateDisplay() {

        display.innerHTML = "";


        for (let i = 0; i < queue.length; i++) {
            const item = document.createElement("div")
            item.className = "queue-item";
            item.textContent = queue[i];
            display.appendChild(item);
        }


    }

    document.getElementById("enqueue").addEventListener("click", ()=>{
        if(input.value.trim() !== ""){

            queue.push(input.value.trim())
            input.value = "";
            updateDisplay();
        }
    } );

    document.getElementById("dequeue").addEventListener("click", ()=>{
        queue.shift();
        updateDisplay();
    })

    document.getElementById("clear-btn").addEventListener("click", ()=>{

        queue = [];
        updateDisplay();
    })

    return{

        reset : ()=>{ queue = []; updateDisplay();},cleanup: ()=>{}, setSpeed: ()=>{}
    }

}