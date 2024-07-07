export const GENDER = [
  { _id: 1, name: "male" },
  { _id: 2, name: "female" },
  { _id: 3, name: "others" },
];
export const FOOD_EQUIPMENT_TABLE_COLUMNS = ["ID", "NAME", "COST"];
export const VENUE_TABLE_COLUMNS = ["ID", "NAME", "PLACE", "COST", "CONTACT"];
export const BOOKING_TABLE_COLUMNS = [
  "ID",
  "EVENT MANAGER",
  "EVENT TYPE",
  "VENUE NAME",
  "VENUE TYPE",
  "EVENT DATE",
  "FOOD ITEMS",
  "EQUIPMENTS",
  "GUESTS",
  "EVENT COST",
];

export const EVENT_TYPE = [
  { _id: 1, name: "BirthDay Party" },
  { _id: 2, name: "Conference" },
  { _id: 3, name: "Family Event" },
  { _id: 4, name: "Product Lunch" },
  { _id: 5, name: "Seminar" },
  { _id: 6, name: "Theme Party" },
  { _id: 7, name: "Wedding" },
];

export const VENUE_TYPE = [
  { _id: 1, name: "Indoor" },
  { _id: 2, name: "Outdoor" },
];
