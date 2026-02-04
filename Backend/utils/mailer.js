import nodemailer from 'nodemailer';

export const sendOrderConfirmation = async (order) => {
  const { _id, shippingInfo, products, totalAmount, paymentInfo, createdAt } = order;

  const itemsHtml = products.map(item =>
    `<li>
      <strong>Product ID:</strong> ${item.product}<br/>
      <strong>Size:</strong> ${item.size || 'N/A'}<br/>
      <strong>Quantity:</strong> ${item.quantity}<br/>
      <strong>Price:</strong> $${item.price}
    </li><br/>`
  ).join('');

  const htmlContent = `
    <h2>🛒 Your Order Confirmation</h2>
    <p><strong>Order ID:</strong> ${_id}</p>
    <p><strong>Order Date:</strong> ${new Date(createdAt).toLocaleString()}</p>

    <h3>📦 Shipping Info</h3>
    <p>
      ${shippingInfo.name}<br/>
      ${shippingInfo.address}, ${shippingInfo.city}, ${shippingInfo.state}, ${shippingInfo.postalCode}, ${shippingInfo.country}<br/>
      <strong>Email:</strong> ${shippingInfo.email}
    </p>

    <h3>🧾 Items</h3>
    <ul>${itemsHtml}</ul>

    <h3>💳 Payment Info</h3>
    <p>
      <strong>Status:</strong> ${paymentInfo.status}<br/>
      <strong>Amount:</strong> LKR ${paymentInfo.amount} <br/>
      <strong>Payment ID:</strong> ${paymentInfo.id}
    </p>

    <h3>Total: <span style="color: green;">$\ LKR${totalAmount}</span></h3>

    <p>Thank you for your purchase! Your order is now being processed. You will receive further updates soon.</p>
  `;

  const fromEmail = process.env.MAIL_USER;  // Sender email (your Gmail)
  const toEmailAdmin = 'umarusofficial@gmail.com';  // Admin email to receive order details
  const toEmailCustomer = shippingInfo.email;  // Customer email

  console.log(`Attempting to send email to admin: ${toEmailAdmin}`);
  console.log(`Attempting to send email to customer: ${toEmailCustomer}`);

  if (!toEmailCustomer) {
    console.error('❌ No customer email found!');
    return;
  }

  const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: fromEmail,
      pass: process.env.MAIL_PASS  // Gmail App password
    }
  });

  try {
    // Send email to Admin
    const infoAdmin = await transporter.sendMail({
      from: `"Little Outfit Orders" <${fromEmail}>`,
      to: toEmailAdmin,
      subject: `🛍️ New Order #${_id}`,
      html: htmlContent
    });

    // Send email to Customer
    const infoCustomer = await transporter.sendMail({
      from: `"Little Outfit Orders" <${fromEmail}>`,
      to: toEmailCustomer,
      subject: `🛍️ Order Confirmation #${_id}`,
      html: htmlContent
    });

    console.log(`✅ Email sent FROM: ${fromEmail}`);
    console.log(`📬 Email sent TO (Admin):   ${toEmailAdmin}`);
    console.log(`📬 Email sent TO (Customer): ${toEmailCustomer}`);
    console.log(`📨 Message ID (Admin):      ${infoAdmin.messageId}`);
    console.log(`📨 Message ID (Customer):   ${infoCustomer.messageId}`);
  } catch (err) {
    console.error('❌ Failed to send email:', err.message);
  }
};

export const sendEmployeeAccountEmail = async ({ empName, empEmail, empPassword }) => {
  const fromEmail = process.env.MAIL_USER;

  if (!empEmail) {
    console.error('❌ No employee email provided!');
    return;
  }

  const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: fromEmail,
      pass: process.env.MAIL_PASS
    }
  });

  const htmlContent = `
    <h2>👤 Employee Account Created</h2>
    <p>Hello <strong>${empName}</strong>,</p>
    <p>Your employee account has been successfully created. Below are your credentials:</p>
    <ul>
      <li><strong>Email:</strong> ${empEmail}</li>
      <li><strong>Password:</strong> ${empPassword}</li>
    </ul>
    <p><strong>Note:</strong> Please do not share your credentials with anyone or lose this information.</p>
    <p>Regards,<br/>Team</p>
  `;

  try {
    const info = await transporter.sendMail({
      from: `"Little Outfit HR" <${fromEmail}>`,
      to: empEmail,
      subject: `👤 Your Employee Account Details`,
      html: htmlContent
    });

    console.log(`📧 Employee account email sent to ${empEmail} (Message ID: ${info.messageId})`);
  } catch (err) {
    console.error('❌ Failed to send employee email:', err.message);
  }
};
