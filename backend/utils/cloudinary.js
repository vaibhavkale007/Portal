import dotenv from "dotenv";
dotenv.config(); // 👈 ensure env vars are loaded here

import { v2 as cloudinary } from "cloudinary";

console.log("CLOUDINARY_NAME =", process.env.CLOUDINARY_NAME);
console.log("CLOUDINARY_API_KEY =", process.env.CLOUDINARY_API_KEY ? "LOADED" : "MISSING");
console.log("CLOUDINARY_API_SECRET =", process.env.CLOUDINARY_API_SECRET ? "LOADED" : "MISSING");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;
