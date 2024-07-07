export const validateIsEmpty = (value, identifier) => {
  if (!value || (identifier !== "Image" && ("" + value).trim() === "")) {
    return `${identifier} is required`;
  }
};

export const validateEmail = (value) => {
  const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

  if (!regex.test(value.trim())) {
    return "Invalid Email";
  }
};

export const validateMobile = (value) => {
  if (value.trim().length !== 10) {
    return "Mobile number must be 10 digits";
  }
};

export const matchedPassword = (password, confirmPassword) => {
  if (password !== confirmPassword) {
    return "Password is not matched.";
  }
};

export const validateContact = (contactNo) => {
  if (contactNo?.length < 10) {
    return "Contactshould be 10 digit.";
  }
};

export const validateEvent = (data, setError) => {
  setError((prevError) => {
    return {
      ...prevError,
      date: !data?.date ? "Date is Required" : "",
      guests: !data?.guests ? "No of Guests is required" : "",
      foods:
        !data?.foods || data?.foods.length === 0 ? "Foods are requireds" : "",
      equipments:
        !data?.equipments || data?.equipments.length === 0
          ? "Equipments are requireds"
          : "",
      type: !data?.type ? "Event Type is Required" : "",
      venue: !data?.venue ? "Venue is Required" : "",
      venueType: !data?.venueType ? "Venue Type is Required" : "",
    };
  });

  return;
};
