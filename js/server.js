import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";
import dotenv from "dotenv";
import Razorpay from "razorpay";
import crypto from "crypto";
import { config } from "../config.js";

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(express.static("."));

const razorpay = new Razorpay({
  key_id: config.RAZORPAY_KEY_ID,
  key_secret: config.RAZORPAY_KEY_SECRET,
});

// Endpoint to get Razorpay Key ID
app.get("/get-razorpay-key", (req, res) => {
  res.json({ keyId: config.RAZORPAY_KEY_ID });
});

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const geminiApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${config.GEMINI_API_KEY}`;
    const systemInstruction = "You are NomadNivaas, a specialized AI travel assistant for India tourism. You help travelers plan amazing trips to India, suggest destinations, provide cultural insights, recommend activities, and answer travel-related questions. Be friendly, informative, and passionate about India's incredible diversity. Always provide practical, helpful advice for travelers visiting India.";

    const response = await fetch(geminiApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: systemInstruction },
            { text: `User question: "${userMessage}"` }
          ]
        }]
      })
    });

    const data = await response.json();
    // Extract the text from the Gemini response
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't think of a reply.";
    res.json({ reply });
  } catch (error) {
    console.error("Error with Gemini API:", error);
    res.status(500).json({ reply: "Error talking to the AI. Please check the server logs." });
  }
});

app.post("/create-order", async (req, res) => {
  const options = {
    amount: 49900, // amount in the smallest currency unit (e.g., 499 INR = 49900 paise)
    currency: "INR",
    receipt: `receipt_order_${new Date().getTime()}`,
  };

  try {
    const order = await razorpay.orders.create(options);
    res.json({
      orderId: order.id,
      currency: order.currency,
      amount: order.amount,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    res.status(500).send("Error creating order");
  }
});

app.post("/verify-payment", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const secret = config.RAZORPAY_KEY_SECRET;

  const shasum = crypto.createHmac("sha256", secret);
  shasum.update(`${razorpay_order_id}|${razorpay_payment_id}`);
  const digest = shasum.digest("hex");

  if (digest === razorpay_signature) {
    // Payment is legitimate
    res.json({ status: "success" });
  } else {
    // Payment is fraudulent
    res.status(400).json({ status: "failure" });
  }
});

const PORT = config.PORT;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));