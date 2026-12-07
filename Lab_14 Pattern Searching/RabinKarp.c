/*
Lab 14 - Cat A: Rabin-Karp String Matching Algorithm
Time Complexity: Average O(N + M), Worst O(N * M)
Space Complexity: O(1)
*/
#include <stdio.h>
#include <string.h>
#include <time.h>

#define d 256
#define q 101

void rabinKarp(char pat[], char txt[]) {
    int M = strlen(pat);
    int N = strlen(txt);
    int p = 0;
    int t = 0;
    int h = 1;

    for (int i = 0; i < M - 1; i++) {
        h = (h * d) % q;
    }

    for (int i = 0; i < M; i++) {
        p = (d * p + pat[i]) % q;
        t = (d * t + txt[i]) % q;
    }

    int found = 0;
    for (int i = 0; i <= N - M; i++) {
        if (p == t) {
            int j;
            for (j = 0; j < M; j++) {
                if (txt[i + j] != pat[j]) {
                    break;
                }
            }

            if (j == M) {
                printf("Pattern found at index %d\n", i);
                found = 1;
            }
        }

        if (i < N - M) {
            t = (d * (t - txt[i] * h) + txt[i + M]) % q;
            if (t < 0) {
                t = t + q;
            }
        }
    }

    if (!found) {
        printf("Pattern not found\n");
    }
}

int main() {
    char txt[100];
    char pat[100];

    printf("Enter text: ");
    scanf("%s", txt);

    printf("Enter pattern: ");
    scanf("%s", pat);

    clock_t start = clock();
    rabinKarp(pat, txt);
    clock_t end = clock();

    double cpu_time = ((double)(end - start)) / CLOCKS_PER_SEC;
    printf("Execution Time = %f Seconds\n", cpu_time);

    return 0;
}
