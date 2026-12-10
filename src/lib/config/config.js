import dotenv from "dotenv";

dotenv.config({ path: [`.${process.env.NODE_ENV}.env`] });

const config = {
  port: process.env.PORT || 5000,
  mongoose: {
    uri: process.env.MONGO_URI,
  },
  nodeMailer: {
    email: process.env.EMAIL || "",
    password: process.env.EMAIL_PASS || "",
  },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || "",
    accessExpiresIn: Number(process.env.JWT_ACCESS_EXPIRES_IN),
    refreshSecret: process.env.JWT_REFRESH_SECRET || "",
    refreshExpiresIn: Number(process.env.JWT_REFRESH_EXPIRES_IN),
  },
  encryption: {
    key: process.env.ENCRYPTION_KEY || "",
    saltRound: Number(process.env.SALT_ROUND) || 10,
  },
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID || "",
  },
  redis: {
    url: process.env.REDIS_URL || "",
  },
  cloudinary: {
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  },
  groq:{
    apiKey:process.env.GROQ_API_KEY
  }
};

export default config;
