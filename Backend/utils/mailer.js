import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Set the email address that should receive low stock alerts here.
const DEFAULT_LOW_STOCK_RECIPIENT = "add-recipient-email-here@example.com";
const LOW_STOCK_ALERT_RECIPIENT = "prakashgurudesh@gmail.com";

const createTransporter = () =>
  nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.ADMIN_EMAIL,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

const sendLowStockAlert = async (productName, currentStock) => {
  const recipient =
    LOW_STOCK_ALERT_RECIPIENT ||
    process.env.ALERT_EMAIL ||
    process.env.ADMIN_EMAIL;

  if (!process.env.ADMIN_EMAIL || !process.env.EMAIL_PASSWORD) {
    console.error("Email config is missing. Check ADMIN_EMAIL and EMAIL_PASSWORD.");
    return;
  }

  if (!recipient || recipient === DEFAULT_LOW_STOCK_RECIPIENT) {
    console.error("Set the low stock alert recipient in utils/mailer.js.");
    return;
  }

  const transporter = createTransporter();

  const mailOptions = {
    from: `"Inventory Bot" <${process.env.ADMIN_EMAIL}>`,
    to: recipient,
    subject: `Low Stock Alert: ${productName}`,
    html: `
      <div style="font-family: sans-serif; border: 1px solid #eee; padding: 20px;">
        <h2 style="color: #d32f2f;">Inventory Threshold Reached</h2>
        <p>This is an automated alert to inform you that a product is running low.</p>
        <hr />
        <p><strong>Product Name:</strong> ${productName}</p>
        <p><strong>Remaining Stock:</strong> <span style="color: #d32f2f; font-weight: bold;">${currentStock}</span></p>
        <hr />
        <p style="font-size: 12px; color: #777;">Please log in to the admin panel to update stock levels.</p>
      </div>
    `,
  };

  try {
    await transporter.verify();
    const info = await transporter.sendMail(mailOptions);
    console.log(`Low stock email sent for: ${productName}`);
    console.log(`Message accepted by: ${info.accepted.join(", ")}`);
    console.log(`Message ID: ${info.messageId}`);
  } catch (error) {
    console.error("Error sending low stock email:", error);
  }
};

export default sendLowStockAlert;
