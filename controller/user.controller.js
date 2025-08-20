import User from "../model/user.model.js";
import bcrypt from "bcrypt";

export async function signUp(req, res) {
  try {
    const { fullName, email_id, password } = req.body;
    const existUser = await User.findOne({ email_id });
    // console.log(existUser, "existUser")
    if (existUser) {
      res.status(400).json({ message: "User already exist" });
    } else {
        
const hashedPassword = await bcrypt.hash(req.body.password, 10);
      const createdUser = new User({
        fullName: req.body.fullName,
        email_id: req.body.email_id,
        password: hashedPassword,
      });
      createdUser.save();
      res.status(201).json({ message: "User created successfully" });
    }
  } catch (error) {
    console.error("❌ Error fetching books:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
}

export async function login(req, res) {
  try {
    const { email_id, password } = req.body;
    const existUser = await User.findOne({ email_id });
    if (!existUser) {
      return res.status(400).json({ message: "User does not exist" });
    }
    const match = await bcrypt.compare(password, existUser.password); // ✅ fixed
    if (!match) {
      return res.status(401).json({ message: "Invalid password" });
    }
    res.status(200).json({
        message: "Login successfull",
        user: {
            id: existUser._id,
            fullName: existUser.fullName,
            email_id: existUser.email_id
        },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error", error });
  }
}
