let arr = [];
let isSorting = false;
let isPause = false;


function delay() {
    const speed = document.getElementById('speedSlider').value;
    const delaytime=210 - speed;
    return new Promise(async (resolve) => 
    {
        while(isPause){
            await new Promise(r=>setTimeout(r,50));
        }
    
        setTimeout(resolve,delaytime )
})
}

