import { configureStore } from "@reduxjs/toolkit";
import foodReducer from "./FoodSlice";
import equipmentReducer from "./EquipmentSlice";
import venueReducer from "./VenueSlice";
import authReducer from "./AuthSlice";
import modalReducer from "./ModalSlice";
import eventReducer from "./EventSlice";

const store = configureStore({
  reducer: {
    food: foodReducer,
    equipment: equipmentReducer,
    venue: venueReducer,
    auth: authReducer,
    modal: modalReducer,
    event: eventReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export default store;
