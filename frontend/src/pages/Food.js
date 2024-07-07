import FoodEquipForm from "../components/FoodEquipForm";
import ManagementCard from "../components/Layout/ManagementCard";
import Table from "../components/Table";
import { FOOD_EQUIPMENT_TABLE_COLUMNS } from "../util/GlobalConstants";
import { useDispatch, useSelector } from "react-redux";
import { foodAction } from "../store/FoodSlice";
import { API_HANDLER } from "../apis/ApiHandler";
import { ModalActions } from "../store/ModalSlice";
import { SuccessFullMessage } from "../data/Messages";

const Food = () => {
  const rows = useSelector((state) => state.food.items);

  let existingItem = useSelector((state) => state.food.item);

  const dispatch = useDispatch(foodAction);
  const dispatchModal = useDispatch(ModalActions);

  // ADD and UPDATE data
  const submitHandler = async (data) => {
    const fd = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      fd.append(key, value);
    });

    let resData;

    if (data?._id) {
      resData = await API_HANDLER.FOOD.UPDATE(fd, data._id);
    } else {
      resData = await API_HANDLER.FOOD.CREATE(fd);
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
    dispatch(foodAction.addFoodItem(resData.data));
    dispatch(foodAction.setFoodItem(-1));
  };

  const updateHandler = async (id) => {
    dispatch(foodAction.setFoodItem(id));
  };

  //DELETE data
  const deleteHandler = async (id) => {
    dispatch(foodAction.removeFoodItem(id));
    const resData = await API_HANDLER.FOOD.DELETE(id);
    if (resData.error) {
      dispatchModal(ModalActions.openErrorModal(resData.error.message));
      return;
    }

    dispatchModal(
      ModalActions.openSuccessfulModal(SuccessFullMessage("Deleted"))
    );
  };

  return (
    <ManagementCard title="Food Management">
      <div className="flex mt-4 gap-20 ">
        <FoodEquipForm
          key={Math.random() * 999}
          title="Food"
          item={existingItem && existingItem}
          submitHandler={submitHandler}
        />
        <Table
          title="Food"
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

export default Food;
