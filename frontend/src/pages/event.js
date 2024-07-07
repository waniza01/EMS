import { useDispatch } from "react-redux";
import EventForm from "../components/EventForm";
import Heading from "../components/UI/Heading";
import { eventActions } from "../store/EventSlice";
import { ModalActions } from "../store/ModalSlice";
import { useNavigate } from "react-router-dom";
import { SuccessFullMessage } from "../data/Messages";
import { API_HANDLER } from "../apis/ApiHandler";
import { calculateCosts } from "../util/helperFunction";

const Event = () => {
  const dispatch = useDispatch(eventActions);
  const dispatchModal = useDispatch(ModalActions);
  const navigate = useNavigate();

  const submitHandler = async (data) => {
    data = {
      ...data,
      type: data?.type?.name,
      venueType: data?.venueType?.name,
      totalCost: calculateCosts(data).totalCost,
    };

    const fd = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        let temp = value?.map((item) => ({
          _id: item._id,
          name: item.name,
          cost: item.cost,
        }));
        fd.append(key, JSON.stringify(temp));
      } else if (typeof value === "object" && value !== null) {
        fd.append(key, JSON.stringify(value));
      } else {
        fd.append(key, value);
      }
    });

    const resData = await API_HANDLER.EVENT.CREATE(fd);

    if (resData.error) {
      dispatchModal(
        ModalActions.openErrorModal(resData.error.response.data.message)
      );
      return;
    }
    dispatchModal(
      ModalActions.openSuccessfulModal(SuccessFullMessage("Inserted"))
    );

    dispatch(eventActions.addEvent(resData.data));
    navigate("/");
  };

  return (
    <div className="">
      <Heading
        title="Book an Event"
        customStyle="text-red-400 p-2 text-center"
      />
      <EventForm submitHandler={submitHandler} />
    </div>
  );
};

export default Event;
