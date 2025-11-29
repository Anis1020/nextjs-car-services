"use server";

import dbConnect, { collectionNameObj } from "@/app/lib/dbConnect";
import bcrypt from "bcryptjs";

const authUser = async (payload, isRegister) => {
  try {
    const usersCollection = dbConnect(collectionNameObj.userCollection);
    const { email, password, name } = payload;

    if (!email || !password) {
      return { success: false, message: "Email & password are required" };
    }

    const existingUser = await usersCollection.findOne({ email });

    // ============================
    //  REGISTER
    // ============================
    if (isRegister) {
      if (existingUser) {
        return { success: false, message: "User already exists" };
      }

      const hashedPass = await bcrypt.hash(password, 10);

      const result = await usersCollection.insertOne({
        name,
        email,
        password: hashedPass,
        role: "user",
        createdAt: new Date(),
      });

      return {
        success: true,
        message: "Account created successfully",
        insertedId: result.insertedId.toString(), // safe
      };
    }

    // ============================
    //  LOGIN
    // ============================
    if (!existingUser) {
      return { success: false, message: "User not found" };
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return { success: false, message: "Incorrect password" };
    }

    return {
      success: true,
      message: "Login successful",
      user: {
        _id: existingUser._id.toString(),
        email: existingUser.email,
      },
    };
  } catch (err) {
    return { success: false, message: err.message || "Server error" };
  }
};

export default authUser;
