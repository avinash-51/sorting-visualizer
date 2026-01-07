async function selectionSort() {
    isSorting = true;

    let bars = document.getElementsByClassName('bar');
    for (let i = 0; i < arr.length; i++) {
        let min = i;

        for (let j = i + 1; j < arr.length; j++) {
            bars[min].classList.add('compare');
            bars[j].classList.add('compare');
            await delay();

            if (arr[j] < arr[min]) {
                bars[min].classList.remove('compare')
                min = j;

                await delay();
            }
            bars[j].classList.remove('compare')
        }
        bars[i].classList.add('compare')
        bars[min].classList.add('compare')
        await delay();
        [arr[i], arr[min]] = [arr[min], arr[i]];

        bars[i].classList.remove('compare')
        bars[min].classList.remove('compare')
        bars[i].classList.add('swap')
        bars[min].classList.add('swap')
        await delay();
        bars[i].style.height = arr[i] + 'px'
        bars[min].style.height = arr[min] + 'px'

        bars[i].classList.remove('swap')
        bars[min].classList.remove('swap')
        bars[i].classList.add('sorted');
    }
    isSorting = false;
isPaused = false;
enableControls();
pauseBtn.innerText = "Pause";

}