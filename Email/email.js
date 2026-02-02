import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import template from "./template.js";

export default async function sendEmail(email) {
    // Create a transporter using Ethereal test credentials.
    // For production, replace with your actual SMTP server details.

    const transporter = nodemailer.createTransport({
   service: "gmail",
    auth: {
        user: "shazahamdy011@gmail.com",
        pass: "aiwd gbgp kdco ttjd",
    },
    });

    // Send an email using async/await
    const emailToken = jwt.sign({ email: email }, "myEmail")

    const info = await transporter.sendMail({
        from: '"hello from node app" <shazahamdy011@gmail.com>',
        to: email,
        subject: "Hello ✔",
        text: "Hello world?", // Plain-text version of the message
        html: template(emailToken), // HTML version of the message
    });

    console.log("Message sent:", info.messageId);
}
