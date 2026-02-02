import express from 'express';
import nodemailer from 'nodemailer';

const app = express();
app.use(express.json());

const transporter = nodemailer.createTransport({ sendmail: true });

app.post('/api/chat',(req,res)=>{
 res.json({reply:'ChatGPT-level AI response placeholder'});
});

app.post('/api/payment', async (req,res)=>{
 const method=req.body.method;
 await transporter.sendMail({
   from:'bolting@vertex.ai',
   to:'noreplyvertex31@gmail.com',
   subject:'Payment Received',
   text:`User paid via ${method}`
 });
 await transporter.sendMail({
   from:'bolting@vertex.ai',
   to:'noreply@gmail.com',
   subject:'Admin Payment Alert',
   text:`New ${method} payment`
 });
 res.json({status:'ok'});
});

app.listen(3000,()=>console.log('Bolting backend running'));