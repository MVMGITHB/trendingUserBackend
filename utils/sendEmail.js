// utils/sendEmail.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 465,
  // secure: false, // true for port 465
  auth: {
    user: process.env.SMTP_MAIL,
    pass: process.env.SMTP_PASS,
  },
});



const sendVerificationEmail = async (email,token) => {
  // const verifyLink = `${process.env.CLIENT_URL}`;
  const verifyLink = `https://user.trendingstori.com/api/users/verify-email?token=${token}`;
   console.log(email)
  const mailOptions = {
    from: process.env.SMTP_MAIL,
    to: email,
    subject: "Welcome Aboard - Thank You For Signing Up",
    html:`
  <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; padding: 20px;">
    <h2 style="color: #2C3E50;">Welcome to <span style="color:#e63946;">TrendingStorie</span> 🎉</h2>
    
    <p>
      Welcome to <b>TrendingStorie</b> – a curated content platform built for the busy and the curious.  
      We deliver concise, powerful, and meaningful content around 
      <b>Automobile, Education, E-commerce, Finance, Gaming, Fashion, and Lifestyle</b>  
      in the form of easy-to-digest Top 5 lists.
    </p>

    <p>Please confirm your email address by clicking the button below:</p>

    <p style="text-align: center; margin: 30px 0;">
      <a href="${verifyLink}" 
         style="padding: 12px 24px; background-color: #4CAF50; color: #fff; text-decoration: none; font-size: 16px; border-radius: 5px;">
         Confirm My Email
      </a>
    </p>

    <p>
      Thank you for trusting <b>TrendingStorie</b>.  
      Your daily dose of quick, curated insights is just a click away!
    </p>

    <p style="margin-top: 30px;">Best Regards,<br>
    <b>Team TrendingStorie</b></p>
  </div>
`,
  };

 

  try {
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log("Error sending email:", error);
      } else {
        console.log("Verification email sent:", info.messageId);
      }
    });
  } catch (error) {
    console.log("Send mail failed:", error);
  }
};

export default sendVerificationEmail;
