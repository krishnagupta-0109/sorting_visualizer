let array = [];
let delay = 300;
let isPaused = false;
let pauseResolve;

const explanationText = document.getElementById("process-text");
const theoryText = document.getElementById("theory-text");
const complexityText = document.getElementById("complexity-text");

// ---------------- Theory Map ----------------
const theoryMap = {
    bubble: {theory:"Bubble Sort compares adjacent elements and swaps them if needed.", complexity:"Time: O(n²), Space: O(1)"},
    selection: {theory:"Selection Sort selects the smallest element and places it at the beginning.", complexity:"Time: O(n²), Space: O(1)"},
    insertion: {theory:"Insertion Sort inserts elements into correct position.", complexity:"Time: O(n²), Space: O(1)"},
    merge: {theory:"Merge Sort divides array, sorts halves recursively, then merges.", complexity:"Time: O(n log n), Space: O(n)"},
    quick: {theory:"Quick Sort picks a pivot and partitions elements around it.", complexity:"Time: O(n log n), Space: O(log n)"},
    heap: {theory:"Heap Sort builds a heap and extracts max repeatedly.", complexity:"Time: O(n log n), Space: O(1)"},
    counting: {theory:"Counting Sort counts occurrences of elements and orders them.", complexity:"Time: O(n+k), Space: O(k)"}
}

// ---------------- Utility ----------------
function sleep(ms){return new Promise(resolve=>setTimeout(resolve,ms));}
async function checkPaused(){while(isPaused){await new Promise(resolve=>pauseResolve=resolve);}}
function pauseSorting(){isPaused=true;}
function resumeSorting(){isPaused=false; if(pauseResolve) pauseResolve();}

// ---------------- Generate Array ----------------
function generateArray(size=50){
    array=[]; 
    const container=document.getElementById("bars-container"); 
    container.innerHTML='';
    for(let i=0;i<size;i++){
        const val=Math.floor(Math.random()*300)+10; 
        array.push(val);
        const bar=document.createElement("div"); 
        bar.classList.add("bar"); 
        bar.style.height=`${val}px`; 
        bar.style.width=`${100/size}%`; 
        container.appendChild(bar);
    }
    explanationText.textContent='Press "Start" to begin sorting.';
}

// ---------------- Sorting Algorithms ----------------
async function bubbleSort(){
    const bars=document.getElementsByClassName("bar");
    for(let i=0;i<array.length-1;i++){
        for(let j=0;j<array.length-i-1;j++){
            bars[j].style.backgroundColor="yellow"; bars[j+1].style.backgroundColor="yellow";
            explanationText.textContent=`Comparing ${array[j]} and ${array[j+1]}`; 
            await sleep(delay); await checkPaused();
            if(array[j]>array[j+1]){
                explanationText.textContent=`Swapping ${array[j]} and ${array[j+1]}`; 
                [array[j],array[j+1]]=[array[j+1],array[j]]; 
                bars[j].style.height=`${array[j]}px`; bars[j+1].style.height=`${array[j+1]}px`;
            }
            bars[j].style.backgroundColor="#e50914"; bars[j+1].style.backgroundColor="#e50914";
        }
    }
    explanationText.textContent="Array is sorted!";
}

async function selectionSort(){
    const bars=document.getElementsByClassName("bar");
    for(let i=0;i<array.length;i++){
        let minIndex=i;
        bars[minIndex].style.backgroundColor="orange"; // current min
        for(let j=i+1;j<array.length;j++){
            bars[j].style.backgroundColor="yellow"; 
            explanationText.textContent=`Comparing ${array[j]} and ${array[minIndex]}`;
            await sleep(delay); await checkPaused();
            if(array[j]<array[minIndex]){
                bars[minIndex].style.backgroundColor="#e50914";
                minIndex=j;
                bars[minIndex].style.backgroundColor="orange";
            } else {
                bars[j].style.backgroundColor="#e50914";
            }
        }
        if(minIndex!==i){
            explanationText.textContent=`Swapping ${array[i]} and ${array[minIndex]}`;
            [array[i],array[minIndex]]=[array[minIndex],array[i]]; 
            bars[i].style.height=`${array[i]}px`; bars[minIndex].style.height=`${array[minIndex]}px`;
        }
        bars[i].style.backgroundColor="#e50914";
    }
    explanationText.textContent="Array is sorted!";
}

async function insertionSort(){
    const bars=document.getElementsByClassName("bar");
    for(let i=1;i<array.length;i++){
        let key=array[i]; let j=i-1; 
        bars[i].style.backgroundColor="yellow";
        explanationText.textContent=`Inserting ${key}`;
        await sleep(delay); await checkPaused();
        while(j>=0 && array[j]>key){ 
            array[j+1]=array[j]; 
            bars[j+1].style.height=`${array[j+1]}px`; 
            bars[j].style.backgroundColor="yellow";
            explanationText.textContent=`Moving ${array[j]} to position ${j+1}`;
            await sleep(delay); await checkPaused();
            bars[j].style.backgroundColor="#e50914";
            j--; 
        }
        array[j+1]=key; 
        bars[j+1].style.height=`${key}px`;
        bars[j+1].style.backgroundColor="#e50914";
    }
    explanationText.textContent="Array is sorted!";
}

async function mergeSort(start=0,end=array.length-1){
    if(start>=end) return; 
    const mid=Math.floor((start+end)/2); 
    await mergeSort(start,mid); 
    await mergeSort(mid+1,end); 
    await merge(start,mid,end);
}
async function merge(start,mid,end){
    const bars=document.getElementsByClassName("bar");
    const left=array.slice(start,mid+1); const right=array.slice(mid+1,end+1); 
    let i=0,j=0,k=start;
    while(i<left.length && j<right.length){
        bars[k].style.backgroundColor="yellow";
        explanationText.textContent=`Comparing ${left[i]} and ${right[j]}`;
        await sleep(delay); await checkPaused();
        if(left[i]<=right[j]){array[k]=left[i]; i++;} else {array[k]=right[j]; j++;}
        bars[k].style.height=`${array[k]}px`; bars[k].style.backgroundColor="#e50914";
        k++;
    }
    while(i<left.length){array[k]=left[i]; bars[k].style.height=`${array[k]}px`; bars[k].style.backgroundColor="#e50914"; i++; k++;}
    while(j<right.length){array[k]=right[j]; bars[k].style.height=`${array[k]}px`; bars[k].style.backgroundColor="#e50914"; j++; k++;}
}

async function quickSort(start=0,end=array.length-1){
    if(start<end){
        const pivotIndex=await partition(start,end);
        await quickSort(start,pivotIndex-1); 
        await quickSort(pivotIndex+1,end);
    }
}
async function partition(start,end){
    const bars=document.getElementsByClassName("bar"); const pivot=array[end]; let i=start-1;
    bars[end].style.backgroundColor="orange"; // pivot
    for(let j=start;j<end;j++){
        bars[j].style.backgroundColor="yellow";
        explanationText.textContent=`Comparing ${array[j]} with pivot ${pivot}`;
        await sleep(delay); await checkPaused();
        if(array[j]<pivot){
            i++; [array[i],array[j]]=[array[j],array[i]];
            bars[i].style.height=`${array[i]}px`; bars[j].style.height=`${array[j]}px`;
            explanationText.textContent=`Swapped ${array[i]} and ${array[j]}`;
        }
        bars[j].style.backgroundColor="#e50914";
    }
    [array[i+1],array[end]]=[array[end],array[i+1]]; 
    bars[i+1].style.height=`${array[i+1]}px`; bars[end].style.height=`${array[end]}px`;
    bars[end].style.backgroundColor="#e50914";
    return i+1;
}

async function heapSort(){
    const bars=document.getElementsByClassName("bar"); 
    let n=array.length;
    async function heapify(n,i){
        let largest=i; const left=2*i+1; const right=2*i+2;
        if(left<n && array[left]>array[largest]) largest=left; 
        if(right<n && array[right]>array[largest]) largest=right;
        if(largest!==i){
            explanationText.textContent=`Swapping ${array[i]} and ${array[largest]}`; 
            [array[i],array[largest]]=[array[largest],array[i]];
            bars[i].style.height=`${array[i]}px`; bars[largest].style.height=`${array[largest]}px`; 
            bars[i].style.backgroundColor="yellow"; bars[largest].style.backgroundColor="yellow";
            await sleep(delay); await checkPaused(); 
            bars[i].style.backgroundColor="#e50914"; bars[largest].style.backgroundColor="#e50914";
            await heapify(n,largest);
        }
    }
    for(let i=Math.floor(n/2)-1;i>=0;i--) await heapify(n,i);
    for(let i=n-1;i>0;i--){
        [array[0],array[i]]=[array[i],array[0]]; 
        bars[0].style.height=`${array[0]}px`; bars[i].style.height=`${array[i]}px`; 
        await heapify(i,0);
    }
    explanationText.textContent="Array is sorted!";
}

async function countingSort(){
    const bars=document.getElementsByClassName("bar"); 
    const max=Math.max(...array); 
    const count=Array(max+1).fill(0); 
    for(let num of array) count[num]++;
    let idx=0;
    for(let i=0;i<count.length;i++){
        while(count[i]-->0){
            array[idx]=i; 
            bars[idx].style.height=`${i}px`; 
            bars[idx].style.backgroundColor="yellow";
            explanationText.textContent=`Placing ${i} at position ${idx}`;
            await sleep(delay); await checkPaused();
            bars[idx].style.backgroundColor="#e50914";
            idx++;
        }
    }
    explanationText.textContent="Array is sorted!";
}

// ---------------- Start Sorting ----------------
async function startSort(){
    const algo=document.querySelector(".select-selected").textContent.toLowerCase();
    const selected=theoryMap[algo]; 
    theoryText.textContent=selected.theory; 
    complexityText.textContent=selected.complexity;
    isPaused=false;
    switch(algo){
        case"bubble":await bubbleSort();break;
        case"selection":await selectionSort();break;
        case"insertion":await insertionSort();break;
        case"merge":await mergeSort();break;
        case"quick":await quickSort();break;
        case"heap":await heapSort();break;
        case"counting":await countingSort();break;
    }
    explanationText.textContent="Array is sorted!";
}

// ---------------- Custom Dropdown ----------------
const selectedDiv=document.querySelector(".select-selected"); 
const itemsDiv=document.querySelector(".select-items");
selectedDiv.addEventListener("click",()=>{itemsDiv.classList.toggle("select-hide");});
itemsDiv.querySelectorAll("div").forEach(option=>{option.addEventListener("click",()=>{
    selectedDiv.textContent=option.textContent;
    itemsDiv.classList.add("select-hide");
});});
document.addEventListener("click",e=>{if(!e.target.matches(".select-selected")) itemsDiv.classList.add("select-hide");});

// ---------------- Event Listeners ----------------
document.getElementById("sizeSlider").addEventListener("input",function(){generateArray(this.value);});
document.getElementById("speedSlider").addEventListener("input",function(){delay=1100-parseInt(this.value);});
window.onload=()=>generateArray();
