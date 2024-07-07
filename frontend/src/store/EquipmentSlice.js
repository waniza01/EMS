import { createSlice } from "@reduxjs/toolkit";
import { addItem, removeItem, setItem } from "./commonMethods";

const initialState = { items: [], item: {} };
const equipmentSlice = createSlice({
  name: "equipment",
  initialState,
  reducers: {
    addEquipmentItem(state, action) {
      addItem(state.items, action.payload);
    },

    removeEquipmentItem(state, action) {
      removeItem(state.items, action.payload);
    },

    setEquipmentItem(state, action) {
      state.item = setItem(state.items, action.payload);
    },
    setEquipments(state, action) {
      state.items = action.payload;
    },
  },
});

export const equipmentActions = equipmentSlice.actions;

export default equipmentSlice.reducer;
