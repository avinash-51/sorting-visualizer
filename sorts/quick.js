async function quickSort(low, high, bars) {
    if (low < high) {
        let pivotIndex = await partition(low, high, bars);

        await quickSort(low, pivotIndex - 1, bars);
        await quickSort(pivotIndex + 1, high, bars);
    }

    if (low === 0 && high === arr.length - 1) {
        bars.forEach(bar => bar.classList.add("sorted"));
        isSorting = false;
isPaused = false;
enableControls();
pauseBtn.innerText = "Pause";

    }
}

async function partition(low, high, bars) {
    let pivot = arr[high];

    bars[high].classList.add("swap");

    let i = low - 1;

    for (let j = low; j < high; j++) {
        bars[j].classList.add("compare");
        await delay();

        if (arr[j] < pivot) {
            i++;

            bars[i].classList.add("swap");
            bars[j].classList.add("swap");

            [arr[i],arr[j]] = [arr[j],arr[i]];

          

            bars[i].style.height = arr[i] + "px";
            bars[j].style.height = arr[j] + "px";

            await delay();

            bars[i].classList.remove("swap");
            bars[j].classList.remove("swap");
        }

        bars[j].classList.remove("compare");
    }

    bars[i + 1].classList.add("swap");

    let temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;

    bars[i + 1].style.height = arr[i + 1] + "px";
    bars[high].style.height = arr[high] + "px";

    await delay();

    bars[i + 1].classList.remove("swap");
    bars[high].classList.remove("swap");
    bars[i + 1].classList.add("sorted");
    return i + 1;
}
