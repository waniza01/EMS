import { Outlet } from "react-router-dom";
import MainNavigation from "../components/MainNavigation";
import ErrorModal from "../components/ErrorModal";
import { useDispatch, useSelector } from "react-redux";
import SuccessfullModal from "../components/SuccessfulModal";
import { API_HANDLER } from "../apis/ApiHandler";
import { equipmentActions } from "../store/EquipmentSlice";
import { foodAction } from "../store/FoodSlice";
import { venueActions } from "../store/VenueSlice";
import { eventActions } from "../store/EventSlice";
import { ModalActions } from "../store/ModalSlice";
import { useEffect } from "react";

const RootLayout = () => {
  const foodDispatch = useDispatch(foodAction);
  const equipmentDispatch = useDispatch(equipmentActions);
  const venueDispatch = useDispatch(venueActions);
  const eventDispatch = useDispatch(eventActions);
  const dispatchModal = useDispatch(ModalActions);

  const errorState = useSelector((state) => state.modal.errorModal);
  const successfulState = useSelector((state) => state.modal.successfulModal);
  const isAuthenticate = useSelector((state) => state.auth.isLogin);

  useEffect(() => {
    const getAllData = async () => {
      const allFoods = await API_HANDLER.FOOD.READ();
      const allEquipments = await API_HANDLER.EQUIPMENT.READ();
      const allVenues = await API_HANDLER.VENUE.READ();
      const allEvents = await API_HANDLER.EVENT.READ();
      if (
        allFoods.error ||
        allEquipments.error ||
        allVenues.error ||
        allEvents.error
      ) {
        dispatchModal(
          ModalActions.openErrorModal(
            "Something wewnt wrong when fetching data!!"
          )
        );
        return;
      }
      foodDispatch(foodAction.setFoods(allFoods.data));
      equipmentDispatch(equipmentActions.setEquipments(allEquipments.data));
      venueDispatch(venueActions.setVenues(allVenues.data));

      eventDispatch(eventActions.setEvents(allEvents.data));
    };
    console.log(isAuthenticate);
    if (isAuthenticate) {
      getAllData();
    }
  }, [
    foodDispatch,
    equipmentDispatch,
    venueDispatch,
    eventDispatch,
    dispatchModal,
    isAuthenticate,
  ]);

  return (
    <main className="h-screen overflow-hidden bg-red-200/15">
      {errorState && <ErrorModal open={errorState} />}
      {successfulState && <SuccessfullModal open={successfulState} />}
      <MainNavigation />

      <Outlet />
    </main>
  );
};

export default RootLayout;
