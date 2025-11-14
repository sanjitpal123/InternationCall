import twilio from "twilio";
import dotenv from "dotenv";
dotenv.config();

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

async function createCall() {
  try {
    const call = await client.calls.create({
      from: "+12058501038", // Your Twilio number
      to: "+918392056130",
      url: "https://internationcall-1.onrender.com/voice", // IMPORTANT
    });

    console.log("Call SID:", call.sid);
  } catch (error) {
    console.error("Error making call:", error);
  }
}

createCall();
