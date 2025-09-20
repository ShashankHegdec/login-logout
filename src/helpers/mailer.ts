//Domain.com/veriftoken/...AbortController
import nodemailer from "nodemailer"
import User from "@/models/userModels.js"

import bcryptjs from "bcryptjs"


export const sendEmail=async({email,emailType,userId}:any)=>{
    try {
        //created a hashed token
        const hashedToken=await bcryptjs.hash(userId.toString(),10)

        if(emailType==="VERIFY"){
            await User.findByIdAndUpdate(
              userId,
              {
                verifyToken: hashedToken,
                verifyTokenExpiry: Date.now() + 3600000,
              },
              
            );
        }else if(emailType==="RESET"){
            await User.findByIdAndUpdate(
              userId,
              {
                verifyToken: hashedToken,
                verifyTokenExpiry: Date.now() + 3600000,
              },
              
            );
        }

        var transport=nodemailer.createTransport({
            host:"sandbox.smtp.mailtrap.io",
            port:2525,
            auth:{
                user:"shashank",
                pass:"Hegde"
                //TODO:add credentials to .env
            }

        })

        const mailOptions={
            from:'shashankhegdecs@gmail.com',
            to:email,
            subject:emailType==="VERIFY"?"verify your email":"Reset your password",
            html:`<p>Click <a href="${process.env.domain}/verifyemail?token=${hashedToken}">here</a> to ${emailType==="VERIFY"?"verify your email":"reset your password"} or copy paste the link below in your browser.<br> ${process.env.DOMAIN} /verifyemail?token=${hashedToken}</p>`
        }
        const mailresponse=await transport.sendMail(mailOptions);
        return mailresponse
    } catch (error:any) {
        throw new Error(error.message)
        
    }
}