/**
 * 0/1 Knapsack Algorithm for optimizing vehicle schedules
 * 
 * @param {number} W - Maximum capacity (MechanicHours)
 * @param {Array} tasks - Array of task objects
 * @returns {Object} - Selected tasks, max impact, used hours
 */
const knapsack = (W, tasks) => {
    const n = tasks.length;
    // DP table: rows = tasks, cols = capacity (hours)
    // Since hours might be float, we need to handle it. 
    // Assuming hours are integers based on the problem statement context.
    const dp = Array(n + 1).fill().map(() => Array(W + 1).fill(0));

    // Build DP table
    for (let i = 1; i <= n; i++) {
        for (let w = 0; w <= W; w++) {
            const task = tasks[i - 1];
            // Ensure duration is an integer for array indexing
            const duration = Math.ceil(task.Duration || task.duration);
            const impact = task.Impact || task.impact;

            if (duration <= w) {
                dp[i][w] = Math.max(impact + dp[i - 1][w - duration], dp[i - 1][w]);
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }

    // Traceback to find selected tasks
    let res = dp[n][W];
    const selectedTasks = [];
    let w = W;
    let totalHoursUsed = 0;

    for (let i = n; i > 0 && res > 0; i--) {
        if (res === dp[i - 1][w]) {
            continue;
        } else {
            const task = tasks[i - 1];
            selectedTasks.push(task);
            const duration = Math.ceil(task.Duration || task.duration);
            res -= (task.Impact || task.impact);
            w -= duration;
            totalHoursUsed += duration;
        }
    }

    return {
        selectedTasks: selectedTasks.reverse(),
        maxImpact: dp[n][W],
        totalHoursUsed
    };
};

module.exports = { knapsack };
