export const getProductRequests = () => {
  try {
    return JSON.parse(
      localStorage.getItem("productRequests")
    ) || [];
  } catch (error) {
    return [];
  }
};

export const saveProductRequest = (request) => {
  const requests = getProductRequests();

  requests.push(request);

  localStorage.setItem(
    "productRequests",
    JSON.stringify(requests)
  );
};

export const updateProductRequest = (id, status) => {
  const requests = getProductRequests();

  const updatedRequests = requests.map((request) =>
    request.id === id
      ? {
          ...request,
          status: status,
        }
      : request
  );

  localStorage.setItem(
    "productRequests",
    JSON.stringify(updatedRequests)
  );
};