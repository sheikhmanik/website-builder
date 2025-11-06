import { isEqual } from "lodash";
import { create } from "zustand";

interface WebsiteHistoryState {
  history: any[];
  future: any[];
  current: any[];

  setSnapshot: (data: any) => void;
  setCurrentDirectly: (data: any) => void;
  undo: () => void;
  redo: () => void;
  clearHistory: () => void;
}

export const useWebsiteHistory = create<WebsiteHistoryState>((set, get) => ({
  history: [],
  future: [],
  current: [],

  setSnapshot: (data) => {
    const { current, history } = get();

    // Save only if it's different from the current one
    if (!isEqual(current, data)) {
      console.log("Saving snapshot to history");
      set({
        history: [...history, current].filter(Boolean),
        future: [],
        current: data,
      });
    }
  },

  setCurrentDirectly: (updater) => {
    set((state) => {
      const newCurrent =
        typeof updater === "function" ? updater(state.current) : updater;

      return { current: newCurrent };
    });
  },

  undo: () => {
    const { history, future, current } = get();
    if (history.length === 0) return;

    const previous = history[history.length - 1];
    const newHistory = history.slice(0, -1);

    set({
      history: newHistory,
      future: [current, ...future].filter(Boolean),
      current: previous,
    });
  },

  redo: () => {
    const { history, future, current } = get();
    if (future.length === 0) return;

    const next = future[0];
    const newFuture = future.slice(1);

    set({
      history: [...history, current].filter(Boolean),
      future: newFuture,
      current: next,
    });
  },

  clearHistory: () => set({ history: [], future: [], current: [] }),
}));

// import { create } from "zustand";
// import { isEqual } from "lodash";

// interface WebsiteHistoryState {
//   history: any[];
//   future: any[];
//   current: any[];

//   setSnapshot: (data: any) => void;
//   setCurrentDirectly: (data: any) => void;
//   undo: () => void;
//   redo: () => void;
//   clearHistory: () => void;
// }

// export const useWebsiteHistory = create<WebsiteHistoryState>((set, get) => ({
//   history: [],
//   future: [],
//   current: [],

//   setSnapshot: (data) => {
//     const { current, history } = get();

//     // ✅ Deep equality check — avoids redundant updates
//     if (isEqual(current, data)) {
//       console.log("🟡 Skipping snapshot: same as current");
//       return;
//     }

//     const newData = JSON.parse(JSON.stringify(data));
//     console.log("🟢 Saving snapshot to history");

//     set({
//       history: [...history, current].filter(Boolean),
//       future: [],
//       current: newData,
//     });
//   },

//   setCurrentDirectly: (updater) => {
//     set((state) => {
//       const newCurrent =
//         typeof updater === "function" ? updater(state.current) : updater;
//       return { current: newCurrent };
//     });
//   },

//   undo: () => {
//     const { history, future, current } = get();
//     if (history.length === 0) return;

//     const previous = history[history.length - 1];
//     const newHistory = history.slice(0, -1);

//     set({
//       history: newHistory,
//       future: [current, ...future].filter(Boolean),
//       current: previous,
//     });
//   },

//   redo: () => {
//     const { history, future, current } = get();
//     if (future.length === 0) return;

//     const next = future[0];
//     const newFuture = future.slice(1);

//     set({
//       history: [...history, current].filter(Boolean),
//       future: newFuture,
//       current: next,
//     });
//   },

//   clearHistory: () => set({ history: [], future: [], current: [] }),
// }));
