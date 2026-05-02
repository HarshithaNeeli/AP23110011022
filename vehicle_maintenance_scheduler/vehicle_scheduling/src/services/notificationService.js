/**
 * Priority rules:
 * Placement > Result > Event
 * Then recent timestamp.
 * 
 * Use Max Heap or Sorting algorithm.
 */

// Mapping priorities for easy comparison
const priorityMap = {
    'Placement': 3,
    'Result': 2,
    'Event': 1
};

// Custom Sort function acting like a priority queue extracting top N
const getTopNNotifications = (notifications, N = 10) => {
    // Filter out read notifications if priority is only for unread
    // Assuming the requirement states "Top N important unread notifications."
    const unread = notifications.filter(n => !(n.isRead || n.IsRead));

    unread.sort((a, b) => {
        const typeA = a.type || a.Type;
        const typeB = b.type || b.Type;
        
        const priorityA = priorityMap[typeA] || 0;
        const priorityB = priorityMap[typeB] || 0;

        if (priorityA !== priorityB) {
            // Higher priority first
            return priorityB - priorityA;
        }

        // If priorities are equal, sort by recent timestamp
        const timeA = new Date(a.timestamp || a.Timestamp || a.createdAt || a.CreatedAt).getTime();
        const timeB = new Date(b.timestamp || b.Timestamp || b.createdAt || b.CreatedAt).getTime();

        return timeB - timeA;
    });

    return unread.slice(0, N);
};

module.exports = { getTopNNotifications };
