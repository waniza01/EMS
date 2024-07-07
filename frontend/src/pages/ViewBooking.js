import { useSelector } from "react-redux";
import ManagementCard from "../components/Layout/ManagementCard";
import Table from "../components/Table";
import { BOOKING_TABLE_COLUMNS } from "../util/GlobalConstants";
import { formatData } from "../util/helperFunction";

const ViewBookings = () => {
  const data = useSelector((state) => state.event.events);
  const rows = formatData(data);

  return (
    <ManagementCard title="All Bookings">
      <div className="flex justify-center items-center mt-10">
        <Table
          title="Bookings"
          columns={BOOKING_TABLE_COLUMNS}
          rows={rows}
          customStyles={{ tableLen: "w-[99%]" }}
        />
      </div>
    </ManagementCard>
  );
};

export default ViewBookings;
