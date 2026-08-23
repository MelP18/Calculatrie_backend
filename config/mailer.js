const nodemailer = require("nodemailer");
const mailer_host = process.env.SMTP_HOST;
const mailer_port = process.env.SMTP_PORT;
const mailer_secure = process.env.SMTP_SECURE === 'true';
const mailer_user = process.env.SMTP_USER;
const mailer_pass = process.env.SMTP_PASS;

const mailer = nodemailer.createTransport({
  host: mailer_host,
  port: mailer_port,
  secure: mailer_secure,
  auth: {
    user: mailer_user,
    pass: mailer_pass,
  },
});

module.exports = mailer