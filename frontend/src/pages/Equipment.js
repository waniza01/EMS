import { useDispatch, useSelector } from "react-redux";
import { equipmentActions } from "../store/EquipmentSlice";
import ManagementCard from "../components/Layout/ManagementCard";
import FoodEquipForm from "../components/FoodEquipForm";
import Table from "../components/Table";
import { FOOD_EQUIPMENT_TABLE_COLUMNS } from "../util/GlobalConstants";
import { ModalActions } from "../store/ModalSlice";
import { API_HANDLER } from "../apis/ApiHandler";
import { SuccessFullMessage } from "../data/Messages";

const Equipment = () => {
  const rows = useSelector((state) => state.equipment.items);
  let existingItem = useSelector((state) => state.equipment.item);

  const dispatch = useDispatch(equipmentActions);
  const dispatchModal = useDispatch(ModalActions);

  //ADD AND UPDATE ITEM
  const submitHandler = async (data) => {
    const fd = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      fd.append(key, value);
    });

    let resData;

    if (data?._id) {
      resData = await API_HANDLER.EQUIPMENT.UPDATE(fd, data._id);
    } else {
      resData = await API_HANDLER.EQUIPMENT.CREATE(fd);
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
    dispatch(equipmentActions.addEquipmentItem(resData.data));
    dispatch(equipmentActions.setEquipmentItem(-1));
  };

  const updateHandler = (id) => {
    dispatch(equipmentActions.setEquipmentItem(id));
  };

  //DELETE ITEM
  const deleteHandler = async (id) => {
    dispatch(equipmentActions.removeEquipmentItem(id));

    const resData = await API_HANDLER.EQUIPMENT.DELETE(id);
    if (resData.error) {
      dispatchModal(ModalActions.openErrorModal(resData.error.message));
      return;
    }

    dispatchModal(
      ModalActions.openSuccessfulModal(SuccessFullMessage("Deleted"))
    );
  };

  return (
    <ManagementCard title="Equipment Management">
      <div className="flex mt-4 gap-20 ">
        <FoodEquipForm
          key={Math.random() * 999}
          title="Equipment"
          item={existingItem && existingItem}
          submitHandler={submitHandler}
        />
        <Table
          title="Equipment"
          columns={FOOD_EQUIPMENT_TABLE_COLUMNS}
          rows={rows}
          updateTableColumns={["Edit", "Delete"]}
          updateHandler={updateHandler}
          deleteHandler={deleteHandler}
        />
      </div>
    </ManagementCard>
  );
};

export default Equipment;
