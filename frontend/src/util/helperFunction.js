import { redirect } from "react-router-dom";

export const getAuthToken = () => {
  const token = localStorage.getItem("token");
  return token;
};

export const isLoggedIn = () => {
  const isAuthenticate = getAuthToken();

  if (!isAuthenticate) {
    return redirect("/signin");
  }
  return null;
};

export const parseValue = (val) => JSON.parse(val);

export const imageURL = (file) => {
  const uint8Array = file && file?.data && new Uint8Array(file?.data?.data);
  const blob =
    uint8Array && new Blob([uint8Array], { type: file?.contentType });
  const Image = blob && URL.createObjectURL(blob);
  return Image;
};

export const calculateCosts = (data) => {
  let allCosts = {
    fdCost: 0,
    eqCost: 0,
    totalCost: 0,
  };

  if (data?.foods && data?.foods.length !== 0) {
    allCosts.fdCost =
      data.foods.reduce((total, item) => total + item.cost, 0) *
      (data.guests || 0);
  }

  if (data?.equipments && data?.equipments.length !== 0) {
    allCosts.eqCost = data.equipments.reduce(
      (total, item) => total + item.cost,
      0
    );
  }

  allCosts.totalCost =
    allCosts.fdCost + allCosts.eqCost + (data?.venue?.cost || 0);

  return allCosts;
};

const concatenate = (data) => {
  const items = data?.map((item) => item.name);
  return items?.toString();
};

export const formatData = (data) => {
  const formattedData = data?.map((item) => {
    return {
      _id: item._id,
      user: item.user.name,
      type: item.type,
      venue: item.venue.name,
      venueType: item.venueType,
      date: item.date,
      foods: concatenate(item.foods),
      equipements: concatenate(item.equipments),
      guests: item.guests,
      eventCost: item.totalCost,
    };
  });

  return formattedData;
};
