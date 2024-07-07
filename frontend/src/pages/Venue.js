import { useDispatch, useSelector } from "react-redux";
import { venueActions } from "../store/VenueSlice";
import ManagementCard from "../components/Layout/ManagementCard";

import Table from "../components/Table";
import { VENUE_TABLE_COLUMNS } from "../util/GlobalConstants";
import VenueForm from "../components/VenueForm";
import { ModalActions } from "../store/ModalSlice";
import { API_HANDLER } from "../apis/ApiHandler";
import { SuccessFullMessage } from "../data/Messages";

const Venue = () => {
  const rows = useSelector((state) => state.venue.venues);
  let existingItem = useSelector((state) => state.venue.venue);

  const dispatch = useDispatch(venueActions);
  const dispatchModal = useDispatch(ModalActions);

  // ADD and UPDATE data
  const submitHandler = async (data) => {
    const fd = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      fd.append(key, value);
    });

    let resData;

    if (data?._id) {
      resData = await API_HANDLER.VENUE.UPDATE(fd, data._id);
    } else {
      resData = await API_HANDLER.VENUE.CREATE(fd);
    }

    if (resData.error) {
      dispatchModal(ModalActions.openErrorModal(resData.error.message));
      return;
    }

    dispatchModal(
      ModalActions.openSuccessfulModal(
        SuccessFullMessage(data?._id ? "Updated" : "Inserted")
      )
    );

    dispatch(venueActions.addVenue(resData.data));
    dispatch(venueActions.setVenue(-1));
  };

  const updateHandler = (id) => {
    dispatch(venueActions.setVenue(id));
  };

  const deleteHandler = async (id) => {
    dispatch(venueActions.removeVenue(id));
    const resData = await API_HANDLER.VENUE.DELETE(id);
    if (resData.error) {
      dispatchModal(ModalActions.openErrorModal(resData.error.message));
      return;
    }

    dispatchModal(
      ModalActions.openSuccessfulModal(SuccessFullMessage("Deleted"))
    );
  };

  return (
    <ManagementCard title="Venue Management">
      <div className="flex mt-4 gap-20 ">
        <VenueForm
          key={Math.random() * 999}
          title="Venue"
          item={existingItem && existingItem}
          submitHandler={submitHandler}
        />
        <Table
          title="Venue"
          columns={VENUE_TABLE_COLUMNS}
          rows={rows}
          updateTableColumns={["Edit", "Delete"]}
          updateHandler={updateHandler}
          deleteHandler={deleteHandler}
          customStyles={{ tableLen: "w-[99%]" }}
        />
      </div>
    </ManagementCard>
  );
};

export default Venue;
