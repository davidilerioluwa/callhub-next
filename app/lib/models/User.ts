import mongoose, { Schema, Document } from "mongoose";

const userSchema: Schema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
});
