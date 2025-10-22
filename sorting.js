function renderSorting(container){


   let array = [];

   let animationSpeed = 200;


    container.innerHTML= `


    <h1> Sorting visualiser </h1>
    <div class = "sorting-controls">
    <input id="array-size" type="number" min="5" max="100" value="10">
    <button id="generate-array"> generate array</button>
    <button id="bubble-sort"> bubble sort</button>
    <button id="insertion-sort"> insertion sort </button>
    <button id="clear"> clear </button>   
    </div>
    <div id="sorting-display" class="sorting-display"></div>
    `;

    const display = document.getElementById("sorting-display");

    function generateArray(size=10){

        array = Array.from({length : size}, ()=> Math.floor(Math.random() *100)+1);
        updateDisplay();


    }


    function updateDisplay(){

        display.innerHTML= "";
        array.forEach(value =>{
            const bar = document.createElement("div");
            bar.className = "bar";
            bar.style.height=`${value *2}px`;
            bar.style.width= "20px";
            display.appendChild(bar);
        })

    }


    document.getElementById("generate-array").addEventListener("click", ()=>{
        const size = parseInt(document.getElementById("array-size").value)

        generateArray(size);
    });


    document.getElementById("clear").addEventListener("click", ()=>{
        array = [];
        display.innerHTML = "";
    });

    document.getElementById("bubble-sort").addEventListener("click", async()=>{
        await bubbleSort();
    });


    document.getElementById("insertion-sort").addEventListener("click", async()=>{

        await insertionSort();
    })
    //sebkhansen@hotmail.com
    //Zo6ulX




   async function bubbleSort(){

        updateDisplay();
        
        if(array.length === 0){
          let size =document.getElementById("arrays-size").value || 10;
          generateArray(size);
        }
    for(let i = 0 ; i < array.length -1; i++){
        for(let j = 0; j < array.length -i -1; j++){

            const bars = document.querySelectorAll(".bar")
            
            
            if(bars[j] > 0 && bars[j+1]) {


                bars[j].style.backgroundColor = "red";
                bars[j + 1].style.backgroundColor = "red";
            }

            if(array[j] > array[j +1]){
                
                
                
                const updatedbars = document.querySelectorAll(".bars")
                    
            [array[j], array[j +1]] = [array[j +1], array[j]];
            updateDisplay();
            await sleep(animationSpeed/2)

            }

            bars[j].style.backgroundColor ="blue"
            bars[j+1].style.backgroundColor ="blue"
        }

    }
    }


    async function insertionSort(){
       // Start with a fresh display
       updateDisplay();

        //Generate array if it's empty
        if (array.length === 0) {
            const size = parseInt(document.getElementById("array-size").value) || 10;
            generateArray(size);
        }

       for(let i = 1; i < array.length; i++){
          let key = array[i];
          let j = i-1;

          // Highlight current element being inserted
          const bars = document.querySelectorAll(".bar");
          if (i < bars.length) {
            bars[i].style.backgroundColor = "red";
          }
          await sleep(animationSpeed/2);

          while(j >= 0 && array[j] > key){
              array[j+1] = array[j];
              j--;

              updateDisplay();
              const newbars = document.querySelectorAll(".bar");
              if (j+1 >= 0 && j+1 < newbars.length) {
                newbars[j+1].style.backgroundColor = "red";
              }
              await sleep(animationSpeed/2);
          }

          array[j+1] = key;
          updateDisplay();

          // Mark sorted portion as green
          const updatedbars = document.querySelectorAll(".bar");
          for(let k = 0; k <= i; k++){
              if (k < updatedbars.length) {
                  updatedbars[k].style.backgroundColor = "green";
              }
          }
          await sleep(animationSpeed/2);
       }

       // Mark all bars as green when sorting is complete
       const finalbars = document.querySelectorAll(".bar");
       finalbars.forEach(final => {
           final.style.backgroundColor = "green";
       })

    }

    return {
        reset: () => { array = []; updateDisplay(); },
        cleanup: () => {},
        setSpeed: () => {}
    };


    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }




}
