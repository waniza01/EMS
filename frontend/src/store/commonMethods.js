export const addItem = (items, payload) => {
  const existingItemIndex = items?.findIndex(
    (item) => item._id === payload._id
  );

  if (existingItemIndex === -1) {
    const { name, cost, image, _id } = payload;
    const updateItem = {
      _id,
      name,
      cost,
      image,
    };

    items.push(updateItem);
  } else {
    items[existingItemIndex] = payload;
  }
};

export const removeItem = (items, id) => {
  const existingItemIndex = items.findIndex((item) => item._id === id);

  items.splice(existingItemIndex, 1);
};

export const setItem = (items, id) => {
  const existingItem = items.find((item) => item._id === id);
  return existingItem;
};
