const nodemailer = require("nodemailer");

const sendEmail = (options) => {
  //  create transporter (service that will send email , like "gmail" , "mailgun" , "mailtrap")
  //    define email options (like from, to, subject, email content)
  //  send email
  console.log("SMTP EMAIL:", process.env.SMTP_EMAIL);
  console.log("SMTP PASS:", process.env.SMTP_PASSWORD);
  console.log("HOST:", process.env.SMTP_HOST);
  console.log("PORT:", process.env.SMTP_PORT);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,

    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  const message = {
    from: `E-Shop App <ahmedmohy.khairy.am@gmail.com>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
  };

  return transporter.sendMail(message);
};

module.exports = sendEmail;
