/*
Lab 12 - Cat A: Breadth First Search (BFS) Traversal
Time Complexity: O(V^2) with Adjacency Matrix (or O(V + E) with Adjacency List)
Space Complexity: O(V)
*/
#include <stdio.h>
#include <time.h>

void bfs(int start, int V, int graph[V][V]) {
    int visited[V];
    int queue[V];
    int front = 0, rear = 0;

    for (int i = 0; i < V; i++) {
        visited[i] = 0;
    }

    visited[start] = 1;
    queue[rear++] = start;

    printf("\nBFS Traversal: ");

    while (front < rear) {
        int u = queue[front++];
        printf("%d ", u);

        for (int v = 0; v < V; v++) {
            if (graph[u][v] == 1 && !visited[v]) {
                visited[v] = 1;
                queue[rear++] = v;
            }
        }
    }
    printf("\n");
}

int main() {
    int V, start;

    printf("Enter number of vertices: ");
    scanf("%d", &V);

    int graph[V][V];

    printf("Enter adjacency matrix (%d x %d, 1 for edge, 0 for no edge):\n", V, V);
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            scanf("%d", &graph[i][j]);
        }
    }

    printf("Enter starting vertex: ");
    scanf("%d", &start);

    clock_t startTime = clock();
    bfs(start, V, graph);
    clock_t endTime = clock();

    double cpu_time = ((double)(endTime - startTime)) / CLOCKS_PER_SEC;
    printf("Execution Time = %f Seconds\n", cpu_time);

    return 0;
}
