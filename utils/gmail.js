const nodemailer = require("nodemailer")
require('dotenv').config()
let sendemail=async(email,username)=>{
    
//create a transporter
let transporter =await nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAILUSER,
        pass: process.env.GMAILPASS
    }
})

//compose your message
let messageformat={
    from: process.env.GMAILUSER, // sender address
    to: email, // list of recipients
    subject: "Account Creation", // subject line
    text: `Hi ${username}, Your account has been created successfully.`, // plain text body
    html: `<b>Hi ${username}, Your account has been created successfully.</b>`, // HTML body
  }

//send an email
await transporter.sendMail(messageformat)
console.log("email sent")

}
module.exports = sendemail