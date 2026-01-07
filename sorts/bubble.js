async function bubbleSort() {
    isSorting = true;
    let bars = document.getElementsByClassName('bar');

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            bars[j].classList.add('compare')
            bars[j + 1].classList.add('compare')
            await delay();
            if (arr[j] > arr[j + 1]) {
                bars[j].classList.remove('compare')
                bars[j + 1].classList.remove('compare')
                bars[j].classList.add('swap')
                bars[j + 1].classList.add('swap')
                let temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
                bars[j].style.height = arr[j] + 'px';
                bars[j + 1].style.height = arr[j + 1] + 'px';
                await delay();
                bars[j].classList.remove('swap')
                bars[j + 1].classList.remove('swap')
            }
            await delay();
            bars[j].classList.remove('compare')
            bars[j + 1].classList.remove('compare')
        }
        bars[arr.length - i - 1].classList.add('sorted')
    }
    isSorting = false;
isPaused = false;
enableControls();
pauseBtn.innerText = "Pause";

   
}
