const barContainer = document.getElementById('bars')
let sizeSlider = document.getElementById('sizeSlider')
let sizeValue = document.getElementById('sizeValue')
const algorithm = document.getElementById("algorithm");
let startpausebtn= document.getElementById('startpausebtn')

const controls = [
    document.getElementById("randombtn"),
    document.getElementById("startbtn"),
    document.getElementById("resetbtn"),
    document.getElementById("sizeSlider"),
    document.getElementById("speedSlider"),
    document.getElementById("algorithm")
];

function disableControls() {
    controls.forEach(ctrl => ctrl.disabled = true);
}

function enableControls() {
    controls.forEach(ctrl => ctrl.disabled = false);
}

console.log(controls);


sizeSlider.addEventListener('input', () => {
    sizeValue.innerText = sizeSlider.value;
    genArray();
})
function genArray() {
    
    if (isSorting) return;
    arr = []
    barContainer.innerText = '';
    for (let i = 0; i < sizeSlider.value; i++) {
        let value = Math.floor(Math.random() * 300) + 20
        arr.push(value)

        let bar = document.createElement('div')
        bar.style.height = value + 'px'
        bar.classList.add('bar')
        barContainer.appendChild(bar)
    }

}



startpausebtn.addEventListener('click',()=>{
    if(!isSorting)return;
    
    isPause=!isPause;
    startpausebtn.innerText=isPause?'resume':'pause'
    if(isPause)
    {
        startpausebtn.style.backgroundColor='green';
    }
    else{
        startpausebtn.style.backgroundColor='red';
    }
    
})

async function startSort() {
    if (isSorting) return;

    const algo = algorithm.value;
    if (algo === "") return;
    isSorting = true;
    disableControls();

    if (algo === "bubble") await bubbleSort();
    else if (algo === "selection") await selectionSort();
    else if (algo === "insertion") await insertionSort();
    else if (algo === "quick") {
        const bars = Array.from(document.getElementsByClassName("bar")); // 🔥 freeze
        
        await quickSort(0, arr.length - 1, bars);
    }
    else if(algo==="merge") await mergeSort();

    isSorting=false;

}



function resetArray() {
    if (isSorting) { return; }
    genArray();
}

algorithm.addEventListener("change", () => {
    console.log("Algorithm selected:", algorithm.value);
});

genArray();