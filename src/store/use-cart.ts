export type CartType = { [id: number]: number };
export type CartAction = 
  | { type: "add"; id: number }
  | { type: "remove"; id: number }
  | { type: "removeAll"; id: number }
  | { type: "clear" };

export const reducer = (state: CartType, action: CartAction): CartType => {
  switch (action.type) {
    case "add":
      return { ...state, [action.id]: (state[action.id] || 0) + 1 };
    case "remove":
      if (!state[action.id]) return state;
      const newState1 = { ...state };
      newState1[action.id]--;
      if (newState1[action.id] <= 0) delete newState1[action.id];
      return newState1;
    case "removeAll":
      const newState2 = { ...state };
      delete newState2[action.id];
      return newState2;
    case "clear":
      return {};
    default:
      return state;
  }
};
