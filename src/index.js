import express from "express";
import twilio from "twilio";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.urlencoded({ extended: false }));

// Twilio will request this URL when the call starts
app.post("/voice", (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();

  twiml.say(
    "Hello Calling From Simple Coach Hire , your order is two T shirts and one jeans."
  );
  twiml.say("To confirm your order, press 1. To cancel your order, press 2.");

  const gather = twiml.gather({
    numDigits: 1,
    action: "/handle-key",
    method: "POST",
  });

  gather.say("Please press 1 or 2.");

  res.type("text/xml");
  res.send(twiml.toString());
});

// When user presses a key
app.post("/handle-key", (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  const digit = req.body.Digits;

  if (digit === "1") {
    twiml.say("Congratualtions Sanjit Your order is confirmed");
  } else if (digit === "2") {
    twiml.say("Your order has been cancelled.");
  } else {
    twiml.say("Invalid input.");
  }

  res.type("text/xml");
  res.send(twiml.toString());
});

app.listen(3000, () => console.log("Server running on port 3000"));
