import mongoose from "mongoose";
import User from "./models/User.js";
import Coordinator from "./models/Coordinator.js";
import dotenv from "dotenv";
dotenv.config();

const reset = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await User.deleteOne({ email: "test@test.com" });
  await Coordinator.deleteOne({ email: "test@test.com" });

  await User.deleteOne({ email: "hardik77.aman@gmail.com" });
  await Coordinator.deleteOne({ email: "hardik77.aman@gmail.com" });

  console.log("Done!");
  mongoose.disconnect();
};

reset();