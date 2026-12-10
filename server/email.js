const nodemailer = require("nodemailer");
const transportMail = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_ADD,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendEmailAlret(website) {
  try {
    await transportMail.sendMail({
      from: process.env.EMAIL_ADD,
      to: process.env.EMAIL_ALERT,
      subject: `${website} is down`,
      text: `${website} went down please regenerate the temporary tunnel address`,
    });

    console.log("alert sent");
  } catch (error) {
    console.log("failed to send the mail", error.message);
  }
}

module.exports = { sendEmailAlret };
