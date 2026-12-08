# Design and Analysis of Algorithms - Lab Solutions

A collection of C programs and a browser-based visualizer developed for the Semester 5 Design and Analysis of Algorithms (DAA) laboratory.

The repository includes implementations of fundamental data structures, sorting and searching algorithms, graph algorithms, dynamic programming, greedy methods, and backtracking. It also contains measured execution-data files and lab reports for comparing algorithm behavior.

## Visualizer

The Lab 15 visualizer demonstrates:

- Bubble Sort
- Insertion Sort
- Selection Sort
- Quick Sort
- Merge Sort
- Binary Search

It supports random and custom arrays, adjustable array size and animation speed, start/pause/step controls, performance counters, and time-complexity details.

Open [Lab_15 Algorithm Visualization/index.html](Lab_15%20Algorithm%20Visualization/index.html) directly in a modern browser. No build step or server setup is required.

## Lab Index

| Lab | Topic | Implementations |
| --- | --- | --- |
| [Lab 01](Lab_01%20Basic) | Fundamentals | Closest divisible number, digit count, factorial, Fibonacci series, power of a number, prime factors, sum of numbers |
| [Lab 02](Lab_02%20Stack,%20Queue,%20LL,%20Array) | Linear structures | Stack, queue, linked list, array partition, subarrays, consecutive positive sum, maximum subarray sum |
| [Lab 03](Lab_03%20Sorting) | Sorting and benchmarking | Bubble sort, insertion sort, selection sort, minimum difference, meeting rooms, complexity report |
| [Lab 04](Lab_04%20Heap) | Heaps | Heap sort, K maximum sum combinations, heap sort measurements |
| [Lab 05](Lab_05%20Binary%20Search%20Tree) | Binary search | Array and linked-list binary search, recursive binary search, pair with sum in BST |
| [Lab 06](Lab_06%20Quick&Merge) | Divide and conquer | Quick sort, merge sort, merge sorted arrays in place, move zeros |
| [Lab 07](Lab_07%20Minimum%20Spanning%20Tree) | Minimum spanning trees | Kruskal's algorithm, Prim's algorithm |
| [Lab 08](Lab_08%20Graph%20&%20Greedy) | Graph and greedy methods | Dijkstra's algorithm, fractional knapsack |
| [Lab 09](Lab_09%20Greedy%20Algorithms) | Greedy applications | Huffman coding, job scheduling |
| [Lab 10](Lab_10%20Dynamic%20Programming) | Dynamic programming | Coin change, 0/1 knapsack |
| [Lab 11](Lab_11%20DP%20&%20Shortest%20Paths) | DP and shortest paths | Floyd-Warshall algorithm, longest common subsequence |
| [Lab 12](Lab_12%20Graph%20Traversal) | Graph traversal | Breadth-first search, depth-first search |
| [Lab 13](Lab_13%20Backtracking) | Backtracking | N-Queens |
| [Lab 14](Lab_14%20Pattern%20Searching) | String matching | Rabin-Karp algorithm |
| [Lab 15](Lab_15%20Algorithm%20Visualization) | Interactive visualization | HTML, CSS, and JavaScript visualizer |

## Prerequisites

- A C compiler such as GCC
- Windows PowerShell, Command Prompt, terminal, or an IDE
- A modern web browser for Lab 15

Verify GCC is available:

```powershell
gcc --version
```

## Compile and Run

Run commands from the repository root.

### Compile one program

```powershell
gcc ".\Lab_12 Graph Traversal\BFS.c" -o bfs.exe
```

### Run the program

```powershell
.\bfs.exe
```

Replace the source and output names for other labs. For example:

```powershell
gcc ".\Lab_03 Sorting\BubbleSort.c" -o bubble-sort.exe
.\bubble-sort.exe
```

### Run without an output name

```powershell
gcc ".\Lab_13 Backtracking\NQueens.c" -o n-queens.exe
.\n-queens.exe
```

## Working with Benchmark Files

The sorting and heap labs include text files for different input sizes and cases:

- `1000`, `10000`, and `100000` indicate the number of elements
- `Best`, `Average` or `Avg`, and `Worst` indicate input conditions

Execution times were recorded during local tests and will vary according to hardware, compiler optimization, operating system, and runtime load. Refer to [Sorting Time Complexity](Lab_03%20Sorting/Sorting%20Time%20Complexity.md) and [Heap Sort Time Complexity](Lab_04%20Heap/Heap%20Sort%20Time%20Complexity) for the lab observations.

## Repository Structure

```text
DAA Lab Solution/
|-- Lab_01 Basic/
|-- Lab_02 Stack, Queue, LL, Array/
|-- ...
|-- Lab_14 Pattern Searching/
|-- Lab_15 Algorithm Visualization/
|   |-- index.html
|   |-- style.css
|   `-- app.js
|-- DAA Lab Manual.pdf
`-- 24092026095320AM.pdf
```

## Notes

- C source files are organized by laboratory topic.
- Programs may accept values interactively or use a predefined test case.
- Read each source file for its specific input format.
- The visualizer runs entirely in the browser and does not require an internet connection after the page loads.

