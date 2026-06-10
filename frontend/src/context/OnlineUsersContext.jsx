import { createContext, useContext } from "react";

const OnlineUsersContext = createContext([]);

export const useOnlineUsers = () => {
  return useContext(OnlineUsersContext);
};

export default OnlineUsersContext;