import { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();



export const contato = async (req: Request, res: Response) => {

    //Passo 1: Configurar o transporter
    let transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST as string,
        port: parseInt(process.env.SMTP_PORT as string),
        auth: {
            user: process.env.SMTP_USER as string,
            pass: process.env.SMTP_PASS as string
        }
    });

    //Passo 2: Configurar a mensagem
    let message = {
        from: 'Example <no-reply@example.com>',
        //from: 'nao-responda@gmail.com,
        //replyTo: req.body.from,
        to: 'teste@gmail.com, fulano@hotmail.com',
        subject: 'Assunto legal',
        //subject: req.body.subject,
        html: 'Opa <strong>Teste</strong>, como vai?',//para servidores que suportam html
        //subject: req.body.email,
        text: 'Opa Teste, como vai?' //caso nao suporte,usa esse
    }

    //Passo 3: Enviar a mensagem
    let info = await transport.sendMail(message);

    console.log("INFO", info)

    res.json({success: true});
}