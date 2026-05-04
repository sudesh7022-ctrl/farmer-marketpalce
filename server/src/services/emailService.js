const { Resend } = require('resend');
require('dotenv').config();

const resend = new Resend(process.env.RESEND_API_KEY);
const SENDER_EMAIL = process.env.EMAIL_USER || 'onboarding@resend.dev';

console.log('--- Email Service (Resend Mode) ---');
console.log('Provider: Resend');
console.log('Sender:', SENDER_EMAIL);
console.log('-----------------------------------');

const sendVerificationEmail = async (email, code) => {
  try {
    const { data, error } = await resend.emails.send({
      from: `Agro <${SENDER_EMAIL}>`,
      to: email,
      subject: 'Verify your email - Agro',
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e1e1e1; border-radius: 20px; overflow: hidden; background-color: #faf9f5;">
          <div style="background-color: #154212; color: #ffffff; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 32px; font-weight: 900; letter-spacing: -1px;">Agro</h1>
            <p style="margin: 5px 0 0; opacity: 0.8; font-size: 14px;">Direct Farm-to-Consumer</p>
          </div>
          <div style="padding: 50px 40px; text-align: center; color: #1b1c1a;">
            <h2 style="margin-bottom: 20px; font-size: 24px; font-weight: 800;">Verify Your Email</h2>
            <p style="font-size: 16px; line-height: 1.6; color: #42493e; margin-bottom: 40px;">
              Welcome to the harvest! Use the secure verification code below to activate your account and start supporting local farmers.
            </p>
            <div style="background-color: #f0f2ed; padding: 25px; border-radius: 16px; font-size: 36px; font-weight: 900; letter-spacing: 12px; color: #154212; display: inline-block; border: 2px solid #a1d494;">
              ${code}
            </div>
            <p style="font-size: 13px; color: #72796e; margin-top: 40px;">
              This code expires in 10 minutes. If you didn't create an account with us, please disregard this email.
            </p>
          </div>
          <div style="background-color: #efeeea; padding: 25px; text-align: center; font-size: 12px; color: #72796e;">
            &copy; ${new Date().getFullYear()} Agro Marketplace. <br/>
            Promoting sustainable agriculture across the globe.
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('[RESEND ERROR]', error);
      return false;
    }

    console.log(`[RESEND EMAIL] Successfully sent to ${email}. ID: ${data.id}`);
    console.log(`[MOCK EMAIL] Verification code for ${email}: ${code}`);
    return true;
  } catch (err) {
    console.error('[RESEND CRITICAL ERROR]', err.message);
    return false;
  }
};

const sendPasswordResetEmail = async (email, token) => {
  try {
    const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password?token=${token}`;
    const { data, error } = await resend.emails.send({
      from: `Agro <${SENDER_EMAIL}>`,
      to: email,
      subject: 'Reset your password - Agro',
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e1e1e1; border-radius: 20px; overflow: hidden; background-color: #faf9f5;">
          <div style="background-color: #154212; color: #ffffff; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 32px; font-weight: 900; letter-spacing: -1px;">Agro</h1>
          </div>
          <div style="padding: 50px 40px; text-align: center; color: #1b1c1a;">
            <h2 style="margin-bottom: 20px; font-size: 24px; font-weight: 800;">Password Reset</h2>
            <p style="font-size: 16px; line-height: 1.6; color: #42493e; margin-bottom: 40px;">
              A password reset was requested for your account. Click the button below to choose a new password.
            </p>
            <a href="${resetUrl}" style="background-color: #154212; color: #ffffff; padding: 18px 36px; text-decoration: none; border-radius: 12px; font-weight: 900; display: inline-block; font-size: 16px;">
              Reset Password
            </a>
            <p style="font-size: 13px; color: #72796e; margin-top: 40px;">
              This link will expire in 1 hour. If you did not request this, please ignore this email.
            </p>
          </div>
        </div>
      `,
    });

    if (error) return false;
    return true;
  } catch (err) {
    return false;
  }
};

const sendLowStockAlert = async (farmerEmail, farmerName, productName, currentQuantity, unit) => {
  try {
    const { data, error } = await resend.emails.send({
      from: `Agro Inventory <${SENDER_EMAIL}>`,
      to: farmerEmail,
      subject: `⚠️ LOW STOCK ALERT: ${productName}`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #ff9800; border-radius: 20px; overflow: hidden; background-color: #fffaf0;">
          <div style="background-color: #ff9800; color: #ffffff; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 32px; font-weight: 900; letter-spacing: -1px;">Agro Inventory</h1>
          </div>
          <div style="padding: 50px 40px; text-align: center; color: #1b1c1a;">
            <h2 style="margin-bottom: 20px; font-size: 24px; font-weight: 800;">Hello ${farmerName},</h2>
            <p style="font-size: 16px; line-height: 1.6; color: #42493e; margin-bottom: 20px;">
              Your inventory for <strong>${productName}</strong> is running low! 
            </p>
            <div style="background-color: #fff; padding: 25px; border-radius: 16px; font-size: 24px; font-weight: 900; color: #ff9800; display: inline-block; border: 2px dashed #ff9800;">
              Current Stock: ${currentQuantity} ${unit}
            </div>
            <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/farmer/dashboard" style="background-color: #154212; color: #ffffff; padding: 18px 36px; text-decoration: none; border-radius: 12px; font-weight: 900; display: inline-block; font-size: 16px; margin-top: 30px;">
              Manage Inventory
            </a>
          </div>
        </div>
      `,
    });

    if (error) return false;
    return true;
  } catch (err) {
    return false;
  }
};

module.exports = {
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendLowStockAlert
};
