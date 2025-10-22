let currentVisualiser = null;
let container = document.getElementById("visualiser");
let animationSpeed = 200;

window.onload = () =>{

container.innerHTML = ` <h2> welcome to the visualiser</h2>
<p>select one of the options</p> `;
};


function loadVisualiser(type){

    container.innerHTML ="";


    if(currentVisualiser && currentVisualiser.cleanup){
        currentVisualiser.cleanup();
    }

    if(type === 'stack'){
        currentVisualiser = renderStack(container)
    }

    else if(type=== 'queue'){
        currentVisualiser = renderQueue(container)
    }

    else if(type === 'sorting'){
        currentVisualiser = renderSorting(container)
    }

   else if(type === 'graph'){
        currentVisualiser = renderGraph(container)
   }

   else if(type === 'pathfinding'){
       currentVisualiser = renderPathFinding(container)
   }


   document.getElementById("speed-slider").addEventListener('input',(e) =>{
    const animationSpeed =  parseInt(e.target.value)
       if(currentVisualiser && currentVisualiser.setSpeed){
           currentVisualiser.setSpeed(animationSpeed);
       }


    });

   document.getElementById("reset-btn").addEventListener('click', ()=>{

       if(currentVisualiser && currentVisualiser.reset){
           currentVisualiser.reset();
       }
   });


}