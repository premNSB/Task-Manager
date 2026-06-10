import api from "./axios";

export const getAllUsers = async () => {

  const response = await api.get(
    "/users"
  );

  return response.data;
};

export const getOnlineUsers =
  async () => {

    const { data } =
      await api.get(
        "/users/online"
      );

    return data;

  };