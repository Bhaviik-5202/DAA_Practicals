/*
Lab 12 - Cat A: Depth First Search (DFS) Traversal
Time Complexity: O(V^2) with Adjacency Matrix (or O(V + E) with Adjacency List)
Space Complexity: O(V)
*/
#include <stdio.h>
#include <time.h>

void dfs(int u, int V, int graph[V][V], int visited[]) {
    visited[u] = 1;
    printf("%d ", u);

    for (int v = 0; v < V; v++) {
        if (graph[u][v] == 1 && !visited[v]) {
            dfs(v, V, graph, visited);
        }
    }
}

int main() {
    int V, start;

    printf("Enter number of vertices: ");
    scanf("%d", &V);

    int graph[V][V];
    int visited[V];

    printf("Enter adjacency matrix (%d x %d, 1 for edge, 0 for no edge):\n", V, V);
    for (int i = 0; i < V; i++) {
        visited[i] = 0;
        for (int j = 0; j < V; j++) {
            scanf("%d", &graph[i][j]);
        }
    }

    printf("Enter starting vertex: ");
    scanf("%d", &start);

    clock_t startTime = clock();
    printf("\nDFS Traversal: ");
    dfs(start, V, graph, visited);
    printf("\n");
    clock_t endTime = clock();

    double cpu_time = ((double)(endTime - startTime)) / CLOCKS_PER_SEC;
    printf("Execution Time = %f Seconds\n", cpu_time);

    return 0;
}
