import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  throw new Error("Missing MONGODB_URI environment variable");
}

declare global {
  var mongooseConn: Promise<typeof mongoose> | undefined;
}

export const connectDB = async () => {
  if (!global.mongooseConn) {
    global.mongooseConn = mongoose.connect(MONGODB_URI);
  }
  return global.mongooseConn;
};

export default connectDB;
