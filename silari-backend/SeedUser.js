import mongoose from "mongoose";
import User from "./models/User.js";

mongoose.connect("mongodb://localhost:27017/silari", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedUser = async () => {
  try {
    const user = new User({
      username: "user",
      email: "user@example.com",
      password: "1234", // akan otomatis di-hash di pre-save
    });

    await user.save();
    console.log("Dummy user created!");
  } catch (err) {
    console.log("Error seeding user:", err.message);
  } finally {
    mongoose.disconnect();
  }
};

seedUser();
