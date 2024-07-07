import React from "react";

const Dropdown = ({
  value,
  onChange,
  values,
  title,
  error,
  multiple = false,
  customeStyle,
}) => {
  return (
    <div
      className={`flex flex-col justify-start py-1 w-[80%] ${customeStyle?.rowSpan}`}
    >
      <label
        className={`text-xl font-semibold pb-1  ${customeStyle?.titleTextColor}`}
      >
        {title}
      </label>
      <select
        className="block w-full p-1.5 outline-none  border-2 border-slate-600 rounded-md focus:outline-none"
        name={value}
        value={
          multiple
            ? Array.isArray(value)
              ? value.map((v) => JSON.stringify(v))
              : []
            : JSON.stringify(value) || ""
        }
        onChange={onChange}
        multiple={multiple}
      >
        {!multiple && <option value="">{title}</option>}
        {values?.map((value) => (
          <option key={value?._id} value={JSON.stringify(value)}>
            {value?.name.toUpperCase()}
          </option>
        ))}
      </select>
      {error && <p className="text-white">{error}</p>}
    </div>
  );
};

export default Dropdown;
