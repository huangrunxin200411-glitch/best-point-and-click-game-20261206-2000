// Inventory: what the keeper carries. Four items can be picked up
// (matches, brass key, iron crank, oars, heavy chain); the rest are
// scene objects. Click an item to select it, click a hotspot to use it.

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selected === id) state.selected = null;
}

export function selectItem(state, id) {
  state.selected = state.selected === id ? null : id;
}
