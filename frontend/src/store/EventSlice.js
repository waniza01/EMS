import { createSlice } from "@reduxjs/toolkit";
import { setItem } from "./commonMethods";

const initialState = { events: [], event: {} };
const eventSlice = createSlice({
  name: "event",
  initialState,
  reducers: {
    addEvent(state, action) {
      state.events.push(action.payload);
    },

    // removeEquipmentItem(state, action) {
    //   removeItem(state.items, action.payload);
    // },

    setEvent(state, action) {
      state.item = setItem(state.events, action.payload);
    },
    setEvents(state, action) {
      state.events = action.payload;
    },
  },
});

export const eventActions = eventSlice.actions;

export default eventSlice.reducer;
