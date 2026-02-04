import axios from "axios";
import dotenv from "dotenv";
dotenv.config(); // Load environment variables

export const sendWhatsappMessage = async (phone, message) => {
  const instanceId = process.env.ULTRAMSG_INSTANCE_ID;
  const token = process.env.ULTRAMSG_TOKEN;
  const url = `https://api.ultramsg.com/${instanceId}/messages/chat`;

  try {
    await axios.post(url, {
      token,
      to: phone, // Include full number with country code
      body: message,
    });

    console.log("WhatsApp message sent to", phone);
  } catch (error) {
    console.error("WhatsApp send error:", error.response?.data || error.message);
  }
};
