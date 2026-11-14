/*
Lab 09 - Cat A: Job Sequencing with Deadlines
Time Complexity: O(N^2)
Space Complexity: O(maxDeadline)
*/
#include <stdio.h>
#include <time.h>

struct Job {
    char id[10];
    int deadline;
    int profit;
};

void jobScheduling(int n, struct Job jobs[]) {
    // Sort jobs by profit in descending order
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (jobs[j].profit < jobs[j + 1].profit) {
                struct Job temp = jobs[j];
                jobs[j] = jobs[j + 1];
                jobs[j + 1] = temp;
            }
        }
    }

    int maxDeadline = 0;
    for (int i = 0; i < n; i++) {
        if (jobs[i].deadline > maxDeadline) {
            maxDeadline = jobs[i].deadline;
        }
    }

    int slot[maxDeadline + 1];
    for (int i = 0; i <= maxDeadline; i++) {
        slot[i] = -1;
    }

    int totalProfit = 0;
    int count = 0;

    for (int i = 0; i < n; i++) {
        for (int j = jobs[i].deadline; j > 0; j--) {
            if (slot[j] == -1) {
                slot[j] = i;
                totalProfit += jobs[i].profit;
                count++;
                break;
            }
        }
    }

    printf("\nTotal Jobs Scheduled: %d\n", count);
    printf("Job Sequence: ");
    for (int i = 1; i <= maxDeadline; i++) {
        if (slot[i] != -1) {
            printf("%s ", jobs[slot[i]].id);
        }
    }
    printf("\nTotal Maximum Profit: %d\n", totalProfit);
}

int main() {
    int n;

    printf("Enter number of jobs: ");
    scanf("%d", &n);

    struct Job jobs[n];

    printf("Enter Job ID, Deadline, and Profit for each job (e.g. J1 2 100):\n");
    for (int i = 0; i < n; i++) {
        scanf("%s %d %d", jobs[i].id, &jobs[i].deadline, &jobs[i].profit);
    }

    clock_t start = clock();
    jobScheduling(n, jobs);
    clock_t end = clock();

    double cpu_time = ((double)(end - start)) / CLOCKS_PER_SEC;
    printf("Execution Time = %f Seconds\n", cpu_time);

    return 0;
}
