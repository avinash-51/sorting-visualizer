async function insertionSort(){
    isSorting=true;
    let bars=document.getElementsByClassName('bar')
    
    
    for(let i=1;i<arr.length;i++)
    {let key=arr[i]
        let j=i-1;

    bars[i].classList.add('compare')
    await delay()
    bars[i].classList.remove('compare')
       
    while(j>=0 && arr[j]>key)
    {   bars[j].classList.add('compare')
        
        bars[j+1].classList.add('swap')
        arr[j+1]=arr[j];
        bars[j+1].style.height=arr[j+1]+'px'

        await delay();

        bars[j].classList.remove('compare')
        
        bars[j+1].classList.remove('swap')
        j--;
    }

    arr[j+1]=key;
    bars[j+1].style.height=key+'px'

    
    }
    for(let i=0;i<bars.length;i++)
    {
        bars[i].classList.add('sorted')
    }
    isSorting = false;
isPaused = false;
enableControls();
pauseBtn.innerText = "Pause";

   
}