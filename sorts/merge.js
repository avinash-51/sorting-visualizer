async function mergeSort(){
    isSorting=true;
    let bars=document.getElementsByClassName('bar');

    await mergeSortHelper(0,arr.length-1,bars);
    for(let i=0;i<bars.length;i++)
    {
        bars[i].classList.add('sorted')
    }
    isSorting = false;
isPaused = false;
enableControls();
pauseBtn.innerText = "Pause";

}

async function mergeSortHelper(left,right,bars){
    if(left>=right)
        return;

    const mid=Math.floor((left+right)/2);

    await mergeSortHelper(left,mid,bars);
    await mergeSortHelper(mid+1,right,bars);

    await merge(left,mid,right,bars);
}

async function merge(left,mid,right,bars){
    let leftarr=arr.slice(left,mid+1);
    let rightarr=arr.slice(mid+1,right+1);

    let i=0,j=0,k=left;
    while(i<leftarr.length && j<rightarr.length)
    {
        bars[k].classList.add('compare');
        await delay();
        if(leftarr[i]<=rightarr[j])
        {
            arr[k]=leftarr[i++];
            
        }
        else
        {
            arr[k]=rightarr[j++];
            
        }
        bars[k].style.height=arr[k]+'px'
        bars[k].classList.remove("compare");
        bars[k].classList.add("swap");
        await delay();
        bars[k].classList.remove("swap");
        k++;
    }

    while(i<leftarr.length)
    {
        arr[k]=leftarr[i++];
         bars[k].style.height=arr[k]+'px'
       
        bars[k].classList.add("swap");
        await delay();
        bars[k].classList.remove("swap");
        k++;
    }
    while(j<rightarr.length)
    {
        arr[k]=rightarr[j++];

         bars[k].style.height=arr[k]+'px'
       
        bars[k].classList.add("swap");
        await delay();
        bars[k].classList.remove("swap");
        k++;
    }
}
