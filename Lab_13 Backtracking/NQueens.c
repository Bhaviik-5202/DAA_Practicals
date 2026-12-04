/*
Lab 13 - Cat A: N-Queens Problem (Backtracking)
Time Complexity: O(N!)
Space Complexity: O(N)
*/
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int isSafe(int board[], int row, int col) {
    for (int i = 0; i < row; i++) {
        if (board[i] == col || abs(board[i] - col) == abs(i - row)) {
            return 0;
        }
    }
    return 1;
}

void printSolution(int board[], int N, int solutionIndex) {
    printf("\nSolution %d:\n", solutionIndex);
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            if (board[i] == j) {
                printf("Q ");
            } else {
                printf(". ");
            }
        }
        printf("\n");
    }
}

void solveNQueens(int board[], int row, int N, int *count) {
    if (row == N) {
        (*count)++;
        printSolution(board, N, *count);
        return;
    }

    for (int col = 0; col < N; col++) {
        if (isSafe(board, row, col)) {
            board[row] = col;
            solveNQueens(board, row + 1, N, count);
        }
    }
}

int main() {
    int N;

    printf("Enter number of Queens: ");
    scanf("%d", &N);

    int board[N];
    int count = 0;

    clock_t start = clock();
    solveNQueens(board, 0, N, &count);
    clock_t end = clock();

    double cpu_time = ((double)(end - start)) / CLOCKS_PER_SEC;

    printf("\nTotal Solutions = %d\n", count);
    printf("Execution Time = %f Seconds\n", cpu_time);

    return 0;
}
