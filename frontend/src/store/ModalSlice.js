import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  errorMessage: "",
  errorModal: false,
  successfulMessage: {},
  successfulModal: false,
};
const ModalSlice = createSlice({
  initialState,
  name: "Modal",
  reducers: {
    openErrorModal(state, action) {
      state.errorModal = true;
      state.errorMessage = action.payload;
    },

    closeErrorModal(state) {
      state.errorModal = false;
    },

    // setErrorMessage(state, action) {

    // },

    openSuccessfulModal(state, action) {
      state.successfulModal = true;
      state.successfulMessage = action.payload;
    },

    closeSuccessModal(state) {
      state.successfulModal = false;
    },

    // setSuccessfulMessage(state, action) {

    // },
  },
});

export const ModalActions = ModalSlice.actions;

export default ModalSlice.reducer;
