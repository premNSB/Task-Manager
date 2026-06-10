//import userModel from "../models/user.model.js";
import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";

export const registerUser = async(req,res) => {
    try {
        console.log(req.body);
        
        const { name, email, password } = req.body;
        const userExists = await User.findOne({ email });

        if(userExists){
            return res.status(400).json({message : "user already exists"});
        }       

        const user = await User.create({ name, email, password });
    

        res.status(201).json({
            _id : user._id,
            name : user.name,
            email : user.email,
            role : user.role,
            token : generateToken(user._id)
        });
    }

    catch(error) {
        console.log(error);

        res.status(500).json({
            message: error.message,        
        });
    }
    
};

export const loginUser = async(req,res) => {

    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if(user && (await user.comparePassword(password))){

            res.json({
                _id : user._id,
                name : user.name,
                email : user.email,
                role : user.role,
                token : generateToken(user._id)
            });
        }

        else {
            res.status(401).json({ message : "invalid credentials" })
        }
    }

    catch(error) {
        console.log(error);

        res.status(500).json({
            message: error.message,
        });
    }
    

};


