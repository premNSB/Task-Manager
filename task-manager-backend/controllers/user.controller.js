import User from "../models/user.model.js";
import onlineUsers from "../socket/onlineUsers.js";

export const getAllUsers = async (
  req,
  res
) => {

  try {

    const users =
      await User.find()
      .select("-password");

    res.json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

export const getOnlineUsers = async (req, res) => {

  try {

    const users = Array.from(
      onlineUsers.keys()
    );
    

    res.json(users);
  }

  catch (error) {
  
    res.status(500).json({
      message: error.message,
    });

  }

};