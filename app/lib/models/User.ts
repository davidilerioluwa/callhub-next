import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  contactInformation: {
    email?: string;
    phoneNumber?: string;
    fullname?: string;
  };
  email?: string;
  address?: string;
  state?: string;
  region?: string;
  guestId?: string;
  userId?: string;
  accountRole?: string;
  password?: string;
  isVerified?: boolean;
  verificationToken?: string;
  verificationTokenExpires?: Date;
}

const userSchema: Schema = new mongoose.Schema({
  contactInformation: {
    email: {
      type: String,
      required: false,
    },
    phoneNumber: {
      type: String,
      required: false,
    },
    fullname: {
      type: String,
      required: false,
    },
  },
  guestId: {
    type: String,
    required: false,
  },
  userId: {
    type: String,
    required: false,
  },
  email: {
    type: String,
    required: false,
  },
  address: {
    type: String,
    required: false,
  },
  state: {
    type: String,
    required: false,
  },
  region: {
    type: String,
    required: false,
  },
  accountRole: {
    type: String,
    enum: ["user", "admin", "superAdmin"],
    required: true,
  },
  password: {
    type: String,
    required: false,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  verificationToken: {
    type: String,
    required: false,
  },
  verificationTokenExpires: {
    type: Date,
    required: false,
  },
});
const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;
