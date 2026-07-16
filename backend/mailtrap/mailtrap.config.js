import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config({path: './backend/.env'});

export const transporter = nodemailer.createTransport({
  host: process.env.MAILTRAP_HOST,
  port: Number(process.env.MAILTRAP_PORT),
  auth: {
    user: process.env.MAILTRAP_USER,
    pass: process.env.MAILTRAP_PASS,
  },
});

export const sender = {
  email: 'sandbox@mailtrap.io',
  name: 'Auth App',
};
