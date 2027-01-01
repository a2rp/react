// mockRealtime.js - in-memory event channel for the simulated teammate workflow.
const listeners = new Set();

export const mockRealtime = {
    subscribe(listener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
    },
    publish(update) {
        listeners.forEach((listener) => listener(update));
    },
};