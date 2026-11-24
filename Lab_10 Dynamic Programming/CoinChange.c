/*
Lab 10 - Cat A: Coin Change Problem (Dynamic Programming)
Time Complexity: O(N * Amount)
Space Complexity: O(Amount)
*/
#include <stdio.h>
#include <time.h>

#define INF 99999

void coinChange(int n, int coins[], int amount) {
    int dp[amount + 1];
    int coinUsed[amount + 1];

    dp[0] = 0;
    coinUsed[0] = -1;

    for (int i = 1; i <= amount; i++) {
        dp[i] = INF;
        coinUsed[i] = -1;

        for (int j = 0; j < n; j++) {
            if (i >= coins[j]) {
                if (dp[i - coins[j]] + 1 < dp[i]) {
                    dp[i] = dp[i - coins[j]] + 1;
                    coinUsed[i] = coins[j];
                }
            }
        }
    }

    if (dp[amount] >= INF) {
        printf("\nCannot make change for amount %d\n", amount);
    } else {
        printf("\nMinimum Coins Required: %d\n", dp[amount]);
        printf("Coins Used: ");

        int curr = amount;
        while (curr > 0) {
            printf("%d ", coinUsed[curr]);
            curr -= coinUsed[curr];
        }
        printf("\n");
    }
}

int main() {
    int n, amount;

    printf("Enter number of coin denominations: ");
    scanf("%d", &n);

    int coins[n];

    printf("Enter coin denominations:\n");
    for (int i = 0; i < n; i++) {
        scanf("%d", &coins[i]);
    }

    printf("Enter total amount: ");
    scanf("%d", &amount);

    clock_t start = clock();
    coinChange(n, coins, amount);
    clock_t end = clock();

    double cpu_time = ((double)(end - start)) / CLOCKS_PER_SEC;
    printf("Execution Time = %f Seconds\n", cpu_time);

    return 0;
}
