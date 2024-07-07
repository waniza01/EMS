import { useSelector } from "react-redux";
import { EVENT_TYPE, VENUE_TYPE } from "../util/GlobalConstants";
import Dropdown from "./Dropdown";
import Button from "./UI/Button";

import Input from "./UI/Input";
import noPhoto from "../assets/noPhoto.jpg";
import { useState } from "react";
import { calculateCosts, imageURL, parseValue } from "../util/helperFunction";
import { validateEvent } from "../util/Validation";

const EventForm = ({ initialData, title = "Event", submitHandler }) => {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const venues = useSelector((state) => state.venue.venues);
  const foods = useSelector((state) => state.food.items);
  const equipments = useSelector((state) => state.equipment.items);

  const validateInputAndSubmitHandler = (event) => {
    event.preventDefault();
    validateEvent(data, setErrors);

    if (
      errors.date ||
      errors.guests ||
      errors.foods ||
      errors.equipments ||
      errors.type ||
      errors.venue ||
      errors.venueType
    ) {
      return;
    }
    submitHandler(data);
  };

  const changeHandler = (value, identifer, type) => {
    if (identifer === "foods" || identifer === "equipments") {
      const selectedOptions = Array.from(value, (option) =>
        parseValue(option.value)
      );

      setData((prevData) => {
        return {
          ...prevData,
          [identifer]: selectedOptions,
        };
      });

      setErrors((prevError) => {
        return {
          ...prevError,
          [identifer]: "",
        };
      });

      return;
    }

    setData((prevData) => {
      return {
        ...prevData,
        [identifer]: type === "dropDown" ? parseValue(value) : value,
      };
    });

    setErrors((prevError) => {
      return {
        ...prevError,
        [identifer]: "",
      };
    });
  };

  const costs = calculateCosts(data);

  return (
    <form
      className="grid grid-cols-1 md:grid-cols-3 gap-2 w-[80%] mx-auto"
      onSubmit={validateInputAndSubmitHandler}
    >
      <Dropdown
        title={`${title} Type`}
        value={data?.type}
        values={EVENT_TYPE}
        customeStyle={{
          titleTextColor: "text-red-200",
        }}
        onChange={(e) => changeHandler(e.target.value, "type", "dropDown")}
        error={errors?.type}
      />

      <Input
        title="No of Guests"
        type="number"
        customStyles={{
          titleTextColor: "text-red-200",
          errorTextColor: "text-white",
        }}
        value={data?.guests || ""}
        name="guests"
        onChange={(e) => changeHandler(e.target.value, "guests")}
        error={errors?.guests}
      />

      <img
        alt="input preview"
        src={imageURL(data?.venue?.image) || noPhoto}
        className="w-full h-[90%] object-cover rounded-md row-span-4 mt-6"
      />
      <Dropdown
        title={`${title} Venue`}
        value={data?.venue}
        values={venues}
        customeStyle={{
          titleTextColor: "text-red-200",
        }}
        onChange={(e) => changeHandler(e.target.value, "venue", "dropDown")}
        name="venue"
        error={errors?.venue}
      />
      <Input
        title="Food Cost"
        type="number"
        customStyles={{
          titleTextColor: "text-red-200",
        }}
        value={costs?.fdCost || ""}
        name="fdCost"
        customInputField={{ disabled: true }}
      />

      <Dropdown
        title={`${title} Venue Type`}
        value={data?.venueType}
        values={VENUE_TYPE}
        customeStyle={{
          titleTextColor: "text-red-200",
        }}
        onChange={(e) => changeHandler(e.target.value, "venueType", "dropDown")}
        error={errors?.venueType}
      />

      <Input
        title="Equipment Cost"
        type="number"
        customStyles={{
          titleTextColor: "text-red-200",
        }}
        value={costs?.eqCost || ""}
        name="eqCost"
        customInputField={{ disabled: true }}
      />
      <Input
        title={`${title} Date`}
        name="date"
        type="date"
        customStyles={{
          titleTextColor: "text-red-200",
          errorTextColor: "text-white",
        }}
        value={data?.date || ""}
        onChange={(e) => changeHandler(e.target.value, "date")}
        error={errors?.date}
      />

      <Input
        title="Venue Cost"
        type="number"
        customStyles={{
          titleTextColor: "text-red-200",
          errorTextColor: "text-white",
        }}
        value={data?.venue?.cost || ""}
        name="venueCost"
        customInputField={{ disabled: true }}
      />
      <Dropdown
        title="Foods"
        value={data?.foods || []}
        values={foods}
        multiple
        customeStyle={{
          rowSpan: "row-span-2  ",
          titleTextColor: "text-red-200",
        }}
        onChange={(e) => changeHandler(e.target.selectedOptions, "foods")}
        error={errors?.foods}
      />
      <Dropdown
        title="Equipments"
        value={data?.equipments || []}
        values={equipments}
        multiple
        customeStyle={{
          rowSpan: "row-span-2",
          titleTextColor: "text-red-200",
          errorTextColor: "text-white",
        }}
        onChange={(e) => changeHandler(e.target.selectedOptions, "equipments")}
        error={errors?.equipments}
      />

      <Input
        title="Total Cost"
        type="number"
        customStyles={{
          titleTextColor: "text-red-200",
        }}
        value={costs?.totalCost || ""}
        name="totalCost"
        customInputField={{ disabled: true }}
      />

      <Button type="submit" title="Submit" customStyles="mt-0 w-[80%]" />
    </form>
  );
};

export default EventForm;
