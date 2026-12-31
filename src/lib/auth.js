import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing");
const db = new MongoClient(process.env.MONGODB_URI).db("roktosetu");
const str = { type: "string", required: true };
const site = "https://roktoshetu-sigma.vercel.app";
const baseURL = process.env.VERCEL ? site : "http://localhost:3000";

export const auth = betterAuth({
  baseURL,
  trustedOrigins: [site, "http://localhost:3000"],
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  user: {
    additionalFields: {
      phone: { type: "string", required: false },
      sharePhone: { type: "string", required: false },
      bloodGroup: str,
      district: str,
      upazila: str,
      role: { type: "string", defaultValue: "donor", input: false },
      status: { type: "string", defaultValue: "active", input: false },
    },
  },
  plugins: [jwt()],
});
