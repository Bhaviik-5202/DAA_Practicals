// DAA Algorithm Visualizer - Lab 15
// Supports Bubble, Insertion, Selection, Quick, Merge Sort and Binary Search

const ALGORITHMS_INFO = {
    bubble: {
        name: "Bubble Sort",
        paradigm: "Brute Force / Comparison",
        desc: "Iteratively compares adjacent elements and swaps them if they are in the wrong order. Larger elements bubble up to the end of the array with each pass.",
        best: "O(n)",
        avg: "O(n²)",
        worst: "O(n²)",
        space: "O(1)"
    },
    insertion: {
        name: "Insertion Sort",
        paradigm: "Incremental Insertion",
        desc: "Builds the sorted array one item at a time by picking the next element and shifting larger elements to the right to insert it in its proper position.",
        best: "O(n)",
        avg: "O(n²)",
        worst: "O(n²)",
        space: "O(1)"
    },
    selection: {
        name: "Selection Sort",
        paradigm: "Greedy Selection",
        desc: "Finds the minimum element from the unsorted part of the array and puts it at the beginning. Performs exactly O(n) swaps.",
        best: "O(n²)",
        avg: "O(n²)",
        worst: "O(n²)",
        space: "O(1)"
    },
    quick: {
        name: "Quick Sort",
        paradigm: "Divide and Conquer",
        desc: "Picks a pivot element, partitions the array such that smaller elements are on the left and greater on the right, and recursively sorts sub-arrays.",
        best: "O(n log n)",
        avg: "O(n log n)",
        worst: "O(n²)",
        space: "O(log n)"
    },
    merge: {
        name: "Merge Sort",
        paradigm: "Divide and Conquer",
        desc: "Divides the array into two halves, recursively sorts them, and merges the two sorted halves into a single sorted array.",
        best: "O(n log n)",
        avg: "O(n log n)",
        worst: "O(n log n)",
        space: "O(n)"
    },
    binary: {
        name: "Binary Search",
        paradigm: "Decrease and Conquer",
        desc: "Searches a sorted array by repeatedly dividing the search interval in half. Compares the target value to the middle element.",
        best: "O(1)",
        avg: "O(log n)",
        worst: "O(log n)",
        space: "O(1)"
    }
};

// State Variables
let currentArray = [];
let animationSteps = [];
let currentStepIndex = 0;
let isPlaying = false;
let animationTimer = null;
let startTime = null;
let timerInterval = null;

let comparisons = 0;
let swaps = 0;
let accesses = 0;

// DOM Elements
const barsContainer = document.getElementById('bars-container');
const statusOverlay = document.getElementById('status-overlay');
const algoSelect = document.getElementById('algorithm-select');
const sizeSlider = document.getElementById('size-slider');
const sizeVal = document.getElementById('size-val');
const speedSlider = document.getElementById('speed-slider');
const speedVal = document.getElementById('speed-val');
const targetGroup = document.getElementById('search-target-group');
const targetInput = document.getElementById('target-input');

const btnStart = document.getElementById('btn-start');
const btnPause = document.getElementById('btn-pause');
const btnStep = document.getElementById('btn-step');
const btnReset = document.getElementById('btn-reset');
const btnLoadCustom = document.getElementById('btn-load-custom');
const customInput = document.getElementById('custom-input');

const statComparisons = document.getElementById('stat-comparisons');
const statSwaps = document.getElementById('stat-swaps');
const statTime = document.getElementById('stat-time');
const statAccesses = document.getElementById('stat-accesses');

const infoTitle = document.getElementById('info-title');
const infoParadigm = document.getElementById('info-paradigm');
const infoDesc = document.getElementById('info-desc');
const compBest = document.getElementById('comp-best');
const compAvg = document.getElementById('comp-avg');
const compWorst = document.getElementById('comp-worst');
const compSpace = document.getElementById('comp-space');

// Initialization
function init() {
    updateAlgorithmInfo();
    generateRandomArray();
    setupEventListeners();
}

function updateAlgorithmInfo() {
    const algo = ALGORITHMS_INFO[algoSelect.value];
    infoTitle.textContent = algo.name;
    infoParadigm.textContent = algo.paradigm;
    infoDesc.textContent = algo.desc;
    compBest.textContent = algo.best;
    compAvg.textContent = algo.avg;
    compWorst.textContent = algo.worst;
    compSpace.textContent = algo.space;

    if (algoSelect.value === 'binary') {
        targetGroup.style.display = 'flex';
    } else {
        targetGroup.style.display = 'none';
    }
}

function generateRandomArray(size = parseInt(sizeSlider.value)) {
    stopAnimation();
    currentArray = [];
    for (let i = 0; i < size; i++) {
        currentArray.push(Math.floor(Math.random() * 85) + 10);
    }
    if (algoSelect.value === 'binary') {
        currentArray.sort((a, b) => a - b);
        targetInput.value = currentArray[Math.floor(Math.random() * currentArray.length)];
    }
    renderBars(currentArray);
    resetStats();
    statusOverlay.textContent = "Ready to visualize " + ALGORITHMS_INFO[algoSelect.value].name;
}

function renderBars(arr, activeIndices = {}, state = {}) {
    barsContainer.innerHTML = '';
    const maxVal = Math.max(...arr, 100);

    arr.forEach((val, idx) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'bar-wrapper';

        const bar = document.createElement('div');
        bar.className = 'bar';
        const heightPercent = (val / maxVal) * 90;
        bar.style.height = `${heightPercent}%`;

        // Apply classes
        if (state.sorted && state.sorted.includes(idx)) {
            bar.classList.add('sorted');
        } else if (activeIndices.comparing && activeIndices.comparing.includes(idx)) {
            bar.classList.add('comparing');
        } else if (activeIndices.swapping && activeIndices.swapping.includes(idx)) {
            bar.classList.add('swapping');
        } else if (activeIndices.pivot === idx) {
            bar.classList.add('pivot');
        }

        wrapper.appendChild(bar);

        if (arr.length <= 35) {
            const label = document.createElement('span');
            label.className = 'bar-label';
            label.textContent = val;
            wrapper.appendChild(label);
        }

        barsContainer.appendChild(wrapper);
    });
}

function resetStats() {
    comparisons = 0;
    swaps = 0;
    accesses = 0;
    statComparisons.textContent = "0";
    statSwaps.textContent = "0";
    statAccesses.textContent = "0";
    statTime.textContent = "0.00s";
    clearInterval(timerInterval);
}

function getDelay() {
    const val = parseInt(speedSlider.value);
    // Invert: 1 -> 500ms, 100 -> 10ms
    return Math.floor(520 - (val * 5));
}

// Generate Steps
function buildSteps() {
    const arr = [...currentArray];
    const steps = [];
    const algo = algoSelect.value;

    if (algo === 'bubble') {
        const n = arr.length;
        const sortedIndices = [];
        for (let i = 0; i < n - 1; i++) {
            let swapped = false;
            for (let j = 0; j < n - i - 1; j++) {
                steps.push({
                    type: 'compare',
                    arr: [...arr],
                    indices: { comparing: [j, j + 1] },
                    sorted: [...sortedIndices],
                    msg: `Comparing arr[${j}] (${arr[j]}) and arr[${j + 1}] (${arr[j + 1]})`
                });

                if (arr[j] > arr[j + 1]) {
                    const temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                    steps.push({
                        type: 'swap',
                        arr: [...arr],
                        indices: { swapping: [j, j + 1] },
                        sorted: [...sortedIndices],
                        msg: `Swapping ${arr[j]} and ${arr[j + 1]}`
                    });
                }
            }
            sortedIndices.push(n - i - 1);
            if (!swapped) break;
        }
        for (let i = 0; i < n; i++) if (!sortedIndices.includes(i)) sortedIndices.push(i);
        steps.push({
            type: 'done',
            arr: [...arr],
            indices: {},
            sorted: [...sortedIndices],
            msg: "Array is completely sorted!"
        });
    } else if (algo === 'selection') {
        const n = arr.length;
        const sortedIndices = [];
        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            for (let j = i + 1; j < n; j++) {
                steps.push({
                    type: 'compare',
                    arr: [...arr],
                    indices: { comparing: [minIdx, j] },
                    sorted: [...sortedIndices],
                    msg: `Comparing current min arr[${minIdx}] (${arr[minIdx]}) with arr[${j}] (${arr[j]})`
                });
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx !== i) {
                const temp = arr[i];
                arr[i] = arr[minIdx];
                arr[minIdx] = temp;
                steps.push({
                    type: 'swap',
                    arr: [...arr],
                    indices: { swapping: [i, minIdx] },
                    sorted: [...sortedIndices],
                    msg: `Swapped minimum element ${arr[i]} into position ${i}`
                });
            }
            sortedIndices.push(i);
        }
        sortedIndices.push(n - 1);
        steps.push({
            type: 'done',
            arr: [...arr],
            indices: {},
            sorted: [...sortedIndices],
            msg: "Array is completely sorted!"
        });
    } else if (algo === 'insertion') {
        const n = arr.length;
        const sortedIndices = [0];
        for (let i = 1; i < n; i++) {
            const key = arr[i];
            let j = i - 1;
            steps.push({
                type: 'compare',
                arr: [...arr],
                indices: { pivot: i, comparing: [j] },
                sorted: [...sortedIndices],
                msg: `Inserting key ${key} into sorted left partition`
            });
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                steps.push({
                    type: 'swap',
                    arr: [...arr],
                    indices: { swapping: [j, j + 1] },
                    sorted: [...sortedIndices],
                    msg: `Shifting ${arr[j + 1]} to the right`
                });
                j--;
            }
            arr[j + 1] = key;
            sortedIndices.push(i);
            steps.push({
                type: 'swap',
                arr: [...arr],
                indices: { swapping: [j + 1] },
                sorted: [...sortedIndices],
                msg: `Placed key ${key} at index ${j + 1}`
            });
        }
        steps.push({
            type: 'done',
            arr: [...arr],
            indices: {},
            sorted: Array.from({ length: n }, (_, i) => i),
            msg: "Array is completely sorted!"
        });
    } else if (algo === 'quick') {
        const sortedIndices = [];
        function partition(low, high) {
            const pivot = arr[high];
            let i = low - 1;
            steps.push({
                type: 'compare',
                arr: [...arr],
                indices: { pivot: high },
                sorted: [...sortedIndices],
                msg: `Partition range [${low}..${high}] with pivot ${pivot}`
            });
            for (let j = low; j < high; j++) {
                steps.push({
                    type: 'compare',
                    arr: [...arr],
                    indices: { comparing: [j], pivot: high },
                    sorted: [...sortedIndices],
                    msg: `Comparing arr[${j}] (${arr[j]}) with pivot (${pivot})`
                });
                if (arr[j] < pivot) {
                    i++;
                    const temp = arr[i];
                    arr[i] = arr[j];
                    arr[j] = temp;
                    steps.push({
                        type: 'swap',
                        arr: [...arr],
                        indices: { swapping: [i, j], pivot: high },
                        sorted: [...sortedIndices],
                        msg: `Swapped smaller element ${arr[i]} into left partition`
                    });
                }
            }
            const temp = arr[i + 1];
            arr[i + 1] = arr[high];
            arr[high] = temp;
            sortedIndices.push(i + 1);
            steps.push({
                type: 'swap',
                arr: [...arr],
                indices: { swapping: [i + 1, high] },
                sorted: [...sortedIndices],
                msg: `Placed pivot ${arr[i + 1]} at final position ${i + 1}`
            });
            return i + 1;
        }

        function quickSortRec(low, high) {
            if (low < high) {
                const pi = partition(low, high);
                quickSortRec(low, pi - 1);
                quickSortRec(pi + 1, high);
            } else if (low === high) {
                sortedIndices.push(low);
            }
        }
        quickSortRec(0, arr.length - 1);
        steps.push({
            type: 'done',
            arr: [...arr],
            indices: {},
            sorted: Array.from({ length: arr.length }, (_, i) => i),
            msg: "Array is completely sorted!"
        });
    } else if (algo === 'merge') {
        const sortedIndices = [];
        function merge(lb, mid, ub) {
            const temp = [];
            let i = lb, j = mid + 1;
            while (i <= mid && j <= ub) {
                steps.push({
                    type: 'compare',
                    arr: [...arr],
                    indices: { comparing: [i, j] },
                    sorted: [...sortedIndices],
                    msg: `Comparing left element arr[${i}] (${arr[i]}) and right element arr[${j}] (${arr[j]})`
                });
                if (arr[i] <= arr[j]) {
                    temp.push(arr[i++]);
                } else {
                    temp.push(arr[j++]);
                }
            }
            while (i <= mid) temp.push(arr[i++]);
            while (j <= ub) temp.push(arr[j++]);
            for (let k = 0; k < temp.length; k++) {
                arr[lb + k] = temp[k];
                steps.push({
                    type: 'swap',
                    arr: [...arr],
                    indices: { swapping: [lb + k] },
                    sorted: [...sortedIndices],
                    msg: `Merging element ${temp[k]} into position ${lb + k}`
                });
            }
            if (lb === 0 && ub === arr.length - 1) {
                for (let k = 0; k < arr.length; k++) sortedIndices.push(k);
            }
        }

        function mergeSortRec(lb, ub) {
            if (lb < ub) {
                const mid = Math.floor((lb + ub) / 2);
                mergeSortRec(lb, mid);
                mergeSortRec(mid + 1, ub);
                merge(lb, mid, ub);
            }
        }
        mergeSortRec(0, arr.length - 1);
        steps.push({
            type: 'done',
            arr: [...arr],
            indices: {},
            sorted: Array.from({ length: arr.length }, (_, i) => i),
            msg: "Array is completely sorted!"
        });
    } else if (algo === 'binary') {
        arr.sort((a, b) => a - b);
        const target = parseInt(targetInput.value);
        let left = 0, right = arr.length - 1;
        let foundIdx = -1;

        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            steps.push({
                type: 'compare',
                arr: [...arr],
                indices: { pivot: mid, comparing: [left, right] },
                sorted: [],
                msg: `Range [${left}..${right}]. Checking middle element arr[${mid}] = ${arr[mid]}`
            });

            if (arr[mid] === target) {
                foundIdx = mid;
                steps.push({
                    type: 'done',
                    arr: [...arr],
                    indices: {},
                    sorted: [mid],
                    msg: `Target ${target} found at index ${mid}!`
                });
                break;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        if (foundIdx === -1) {
            steps.push({
                type: 'done',
                arr: [...arr],
                indices: {},
                sorted: [],
                msg: `Target ${target} was not found in the array.`
            });
        }
    }

    return steps;
}

function executeStep() {
    if (currentStepIndex >= animationSteps.length) {
        finishAnimation();
        return;
    }

    const step = animationSteps[currentStepIndex];
    currentStepIndex++;

    renderBars(step.arr, step.indices, { sorted: step.sorted });
    statusOverlay.textContent = step.msg;

    if (step.type === 'compare') {
        comparisons++;
        accesses += 2;
        statComparisons.textContent = comparisons;
        statAccesses.textContent = accesses;
    } else if (step.type === 'swap') {
        swaps++;
        accesses += 2;
        statSwaps.textContent = swaps;
        statAccesses.textContent = accesses;
    }

    if (step.type === 'done') {
        finishAnimation();
    }
}

function startAnimation() {
    if (animationSteps.length === 0 || currentStepIndex >= animationSteps.length) {
        resetStats();
        animationSteps = buildSteps();
        currentStepIndex = 0;
        startTime = Date.now();
        timerInterval = setInterval(() => {
            const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
            statTime.textContent = `${elapsed}s`;
        }, 50);
    }

    isPlaying = true;
    btnStart.disabled = true;
    btnPause.disabled = false;
    btnStep.disabled = true;
    sizeSlider.disabled = true;
    algoSelect.disabled = true;

    function loop() {
        if (!isPlaying) return;
        executeStep();
        if (currentStepIndex < animationSteps.length) {
            animationTimer = setTimeout(loop, getDelay());
        }
    }
    loop();
}

function pauseAnimation() {
    isPlaying = false;
    clearTimeout(animationTimer);
    btnStart.disabled = false;
    btnPause.disabled = true;
    btnStep.disabled = false;
}

function stopAnimation() {
    isPlaying = false;
    clearTimeout(animationTimer);
    clearInterval(timerInterval);
    animationSteps = [];
    currentStepIndex = 0;

    btnStart.disabled = false;
    btnPause.disabled = true;
    btnStep.disabled = false;
    sizeSlider.disabled = false;
    algoSelect.disabled = false;
}

function finishAnimation() {
    stopAnimation();
    clearInterval(timerInterval);
    statusOverlay.textContent = "Visualization completed!";
}

function setupEventListeners() {
    algoSelect.addEventListener('change', () => {
        updateAlgorithmInfo();
        generateRandomArray();
    });

    sizeSlider.addEventListener('input', (e) => {
        sizeVal.textContent = e.target.value;
        generateRandomArray(parseInt(e.target.value));
    });

    speedSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        if (val < 30) speedVal.textContent = "Slow";
        else if (val < 70) speedVal.textContent = "Medium";
        else speedVal.textContent = "Fast";
    });

    btnStart.addEventListener('click', startAnimation);
    btnPause.addEventListener('click', pauseAnimation);

    btnStep.addEventListener('click', () => {
        if (animationSteps.length === 0) {
            animationSteps = buildSteps();
            currentStepIndex = 0;
            startTime = Date.now();
        }
        executeStep();
    });

    btnReset.addEventListener('click', () => {
        generateRandomArray();
    });

    btnLoadCustom.addEventListener('click', () => {
        const raw = customInput.value.trim();
        if (!raw) return;
        const parsed = raw.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
        if (parsed.length >= 3) {
            stopAnimation();
            currentArray = parsed.slice(0, 50);
            sizeSlider.value = currentArray.length;
            sizeVal.textContent = currentArray.length;
            if (algoSelect.value === 'binary') {
                currentArray.sort((a, b) => a - b);
                targetInput.value = currentArray[0];
            }
            renderBars(currentArray);
            resetStats();
            statusOverlay.textContent = `Loaded custom array (${currentArray.length} items)`;
        } else {
            alert("Please provide at least 3 valid numbers separated by commas.");
        }
    });
}

// Start
init();
