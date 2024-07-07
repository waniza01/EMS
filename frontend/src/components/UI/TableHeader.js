import { useSelector } from "react-redux";

const TableHeader = ({ title, columns, updateTableColumns }) => {
  const role = useSelector((state) => state.auth.role);
  return (
    <thead className="sticky top-0 bg-black dark:text-white z-10">
      <tr className="flex">
        {columns?.map((column) => (
          <th
            key={column}
            scope="col"
            className={`px-6 py-3 ${
              column === "ID" ? "flex-initial w-60" : "flex-initial w-32"
            }`}
          >
            {column}
          </th>
        ))}
        {role === "admin" ? (
          updateTableColumns?.map((col) => (
            <th key={col} scope="col" className="px-6 py-3">
              <span className="sr-only">{col}</span>
            </th>
          ))
        ) : (
          <th key="select" scope="col" className="px-6 py-3">
            <span className="sr-only">select</span>
          </th>
        )}
      </tr>
    </thead>
  );
};

export default TableHeader;
