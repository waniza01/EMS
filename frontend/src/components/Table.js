import { useSelector } from "react-redux";
import TableHeader from "./UI/TableHeader";

const Table = ({
  customStyles,
  title,
  columns,
  updateTableColumns,
  rows,
  updateHandler,
  deleteHandler,
}) => {
  const role = useSelector((state) => state.auth.role);
  return (
    <div
      className={`w-[55%] relative overflow-x-auto shadow-md sm:rounded-lg ${customStyles?.tableLen}`}
    >
      <p className=" p-3 w-full text-lg font-semibold text-left rtl:text-right text-gray-900 dark:text-white dark:bg-red-950">
        Our {title}
      </p>
      <div className="overflow-y-scroll  h-[50vh] bg-red-950 rounded-b-md ">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 bg-white relative">
          <TableHeader
            title={title}
            columns={columns}
            updateTableColumns={updateTableColumns}
          />
          <tbody>
            {rows?.map((row) => {
              return (
                <tr
                  key={row._id}
                  className=" bg-white border-b dark:bg-red-950 dark:border-red-900 hover:bg-red-900 text-white cursor-pointer flex"
                >
                  {Object.entries(row).map(([key, value]) => {
                    if (key !== "image" && key !== "__v") {
                      return (
                        <td
                          key={key}
                          className={`px-6 py-3 ${
                            key === "_id"
                              ? "flex-initial w-60"
                              : "flex-initial w-32"
                          }`}
                        >
                          {value}
                        </td>
                      );
                    }
                  })}
                  {updateTableColumns && (
                    <td className="px-6 py-4 text-right flex-initial w-32 self-end">
                      <p
                        className="font-medium text-yellow-300 hover:underline"
                        onClick={() => updateHandler(row._id)}
                      >
                        {role === "admin" ? " Edit" : "Select"}
                      </p>
                    </td>
                  )}
                  {role === "admin" && updateTableColumns && (
                    <td className="px-6 py-4 text-right">
                      <a
                        className="font-medium text-yellow-300 hover:underline self-end"
                        onClick={() => deleteHandler(row._id)}
                      >
                        Delete
                      </a>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
