const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// Configurar transporte de email
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASSWORD
    }
});

// Endpoint para enviar email con PDF
app.post('/api/send-report', async (req, res) => {
    try {
        const { recipientEmail, pdfBase64, pdfFilename, reportDate, totalSales, transactions } = req.body;

        if (!recipientEmail || !pdfBase64) {
            return res.status(400).json({ error: 'Email y PDF son requeridos' });
        }

        // Convertir base64 a buffer
        const pdfBuffer = Buffer.from(pdfBase64, 'base64');

        // Configurar el email
        const mailOptions = {
            from: process.env.GMAIL_USER,
            to: recipientEmail,
            subject: `📊 Reporte de Ventas - Tienda La Cacha [${reportDate}]`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #059669 0%, #047857 100%); padding: 20px; color: white; border-radius: 10px 10px 0 0;">
                        <h1 style="margin: 0;">📊 Reporte de Ventas</h1>
                        <p style="margin: 5px 0 0 0; opacity: 0.9;">Tienda y Miscelánea La Cacha</p>
                    </div>
                    <div style="background: #f9fafb; padding: 20px; border-radius: 0 0 10px 10px;">
                        <p>¡Hola! Aquí está tu reporte de ventas del día.</p>
                        
                        <div style="background: white; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #059669;">
                            <h3 style="margin-top: 0; color: #059669;">Resumen</h3>
                            <p><strong>Fecha:</strong> ${reportDate}</p>
                            <p><strong>Total de Ventas:</strong> <span style="color: #059669; font-size: 20px; font-weight: bold;">${totalSales}</span></p>
                            <p><strong>Número de Transacciones:</strong> ${transactions}</p>
                        </div>

                        <p style="color: #6b7280; font-size: 14px; margin-top: 20px;">
                            ✅ El reporte detallado en PDF se encuentra adjunto a este correo.
                        </p>

                        <div style="background: #f0f9ff; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0891b2;">
                            <p style="margin: 0; color: #0c4a6e; font-size: 14px;">
                                <strong>💡 Tip:</strong> Puedes descargar o imprimir el PDF para tener un registro físico de tus ventas.
                            </p>
                        </div>

                        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">

                        <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                            Este es un correo automático enviado por el Sistema POS La Cacha.<br>
                            No respondas a este correo, solo es informativo.
                        </p>
                    </div>
                </div>
            `,
            attachments: [
                {
                    filename: pdfFilename || 'reporte-ventas.pdf',
                    content: pdfBuffer,
                    contentType: 'application/pdf'
                }
            ]
        };

        // Enviar email
        await transporter.sendMail(mailOptions);

        res.json({
            success: true,
            message: `✅ Reporte enviado exitosamente a ${recipientEmail}`
        });

    } catch (error) {
        console.error('Error al enviar email:', error);
        res.status(500).json({
            success: false,
            error: error.message || 'Error al enviar el reporte'
        });
    }
});

// Endpoint de prueba
app.get('/api/health', (req, res) => {
    res.json({ status: 'Servidor funcionando ✅' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor La Cacha corriendo en http://localhost:${PORT}`);
    console.log(`📧 Sistema de correos configurado`);
});
