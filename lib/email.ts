import { Resend } from 'resend';
import nodemailer from 'nodemailer';

// Initialize email service (Resend recommended)
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Nodemailer fallback
const transporter = (typeof window === 'undefined' && process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) 
  ? nodemailer.createTransporter({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  : null;

export interface EmailTemplate {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export class EmailService {
  static async sendEmail(template: EmailTemplate): Promise<void> {
    try {
      if (resend) {
        // Use Resend (recommended)
        await resend.emails.send({
          from: `${process.env.RESTAURANT_NAME} <${process.env.RESTAURANT_EMAIL}>`,
          to: template.to,
          subject: template.subject,
          html: template.html,
          text: template.text,
        });
      } else {
        // Use Nodemailer fallback
        if (!transporter) {
          console.warn('No email service configured. Please set up either Resend or Nodemailer environment variables.');
          throw new Error('No email service configured');
        }
        await transporter.sendMail({
          from: `${process.env.RESTAURANT_NAME} <${process.env.EMAIL_USER}>`,
          to: template.to,
          subject: template.subject,
          html: template.html,
          text: template.text,
        });
      }
    } catch (error) {
      console.error('Email sending failed:', error);
      throw error;
    }
  }

  // Order Confirmation Email
  static async sendOrderConfirmation(order: any): Promise<void> {
    const template: EmailTemplate = {
      to: order.customer_email || process.env.ADMIN_EMAIL!,
      subject: `Order Confirmation #${order.id.slice(-4)} - ${process.env.RESTAURANT_NAME}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #8B4513, #CD853F); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">${process.env.RESTAURANT_NAME}</h1>
            <p style="color: #FFE4B5; margin: 10px 0 0 0;">Order Confirmation</p>
          </div>
          
          <div style="padding: 30px; background: white;">
            <h2 style="color: #8B4513; margin-bottom: 20px;">Thank you for your order!</h2>
            
            <div style="background: #FFF8DC; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="margin: 0 0 10px 0; color: #8B4513;">Order Details</h3>
              <p><strong>Order #:</strong> ${order.id.slice(-4)}</p>
              <p><strong>Customer:</strong> ${order.customer_name}</p>
              <p><strong>Phone:</strong> ${order.customer_phone}</p>
              <p><strong>Type:</strong> ${order.order_type}</p>
              <p><strong>Total:</strong> $${order.total_amount.toFixed(2)}</p>
              ${order.scheduled_time ? `<p><strong>Scheduled:</strong> ${order.scheduled_time}</p>` : ''}
            </div>

            <h3 style="color: #8B4513;">Items Ordered:</h3>
            <ul style="list-style: none; padding: 0;">
              ${order.items.map((item: any) => `
                <li style="padding: 10px; border-bottom: 1px solid #eee;">
                  <strong>${item.qty}x ${item.name}</strong>
                  ${item.notes ? `<br><em style="color: #666;">Note: ${item.notes}</em>` : ''}
                </li>
              `).join('')}
            </ul>

            <div style="margin-top: 30px; padding: 20px; background: #F0F8FF; border-radius: 8px;">
              <h3 style="margin: 0 0 10px 0; color: #8B4513;">What's Next?</h3>
              <p>We're preparing your order with care. You'll receive updates as your order progresses.</p>
              <p><strong>Estimated time:</strong> 25-35 minutes</p>
            </div>

            <div style="margin-top: 20px; text-align: center;">
              <p style="color: #666;">Questions? Call us at ${process.env.RESTAURANT_PHONE}</p>
              <p style="color: #666;">${process.env.RESTAURANT_ADDRESS}</p>
            </div>
          </div>
        </div>
      `,
      text: `Order Confirmation #${order.id.slice(-4)} - Thank you for your order at ${process.env.RESTAURANT_NAME}!`
    };

    await this.sendEmail(template);
  }

  // Reservation Confirmation Email
  static async sendReservationConfirmation(reservation: any): Promise<void> {
    const template: EmailTemplate = {
      to: reservation.customer_email || process.env.ADMIN_EMAIL!,
      subject: `Reservation Confirmed - ${process.env.RESTAURANT_NAME}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #8B4513, #CD853F); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">${process.env.RESTAURANT_NAME}</h1>
            <p style="color: #FFE4B5; margin: 10px 0 0 0;">Reservation Confirmed</p>
          </div>
          
          <div style="padding: 30px; background: white;">
            <h2 style="color: #8B4513; margin-bottom: 20px;">Your table is reserved!</h2>
            
            <div style="background: #FFF8DC; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="margin: 0 0 15px 0; color: #8B4513;">Reservation Details</h3>
              <p><strong>Name:</strong> ${reservation.customer_name}</p>
              <p><strong>Date:</strong> ${new Date(reservation.reservation_date).toLocaleDateString()}</p>
              <p><strong>Time:</strong> ${reservation.reservation_time}</p>
              <p><strong>Party Size:</strong> ${reservation.party_size} people</p>
              <p><strong>Phone:</strong> ${reservation.customer_phone}</p>
              ${reservation.special_requests ? `<p><strong>Special Requests:</strong> ${reservation.special_requests}</p>` : ''}
            </div>

            <div style="margin-top: 30px; padding: 20px; background: #F0F8FF; border-radius: 8px;">
              <h3 style="margin: 0 0 10px 0; color: #8B4513;">Important Information</h3>
              <ul style="margin: 0; padding-left: 20px;">
                <li>Please arrive 10 minutes before your reservation time</li>
                <li>We'll hold your table for 15 minutes past reservation time</li>
                <li>For changes or cancellations, call us at ${process.env.RESTAURANT_PHONE}</li>
              </ul>
            </div>

            <div style="margin-top: 20px; text-align: center;">
              <p style="color: #666;">We look forward to serving you!</p>
              <p style="color: #666;">${process.env.RESTAURANT_ADDRESS}</p>
              <p style="color: #666;">${process.env.RESTAURANT_PHONE}</p>
            </div>
          </div>
        </div>
      `,
      text: `Reservation Confirmed at ${process.env.RESTAURANT_NAME} for ${reservation.party_size} people on ${reservation.reservation_date} at ${reservation.reservation_time}`
    };

    await this.sendEmail(template);
  }

  // Admin Notification Email
  static async sendAdminNotification(type: 'order' | 'reservation', data: any): Promise<void> {
    const isOrder = type === 'order';
    const template: EmailTemplate = {
      to: process.env.ADMIN_EMAIL || 'npb.guru',
      subject: `New ${isOrder ? 'Order' : 'Reservation'} - ${process.env.RESTAURANT_NAME}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #DC143C; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">New ${isOrder ? 'Order' : 'Reservation'} Alert!</h1>
          </div>
          
          <div style="padding: 20px; background: white;">
            ${isOrder ? `
              <h3>Order #${data.id.slice(-4)}</h3>
              <p><strong>Customer:</strong> ${data.customer_name}</p>
              <p><strong>Phone:</strong> ${data.customer_phone}</p>
              <p><strong>Type:</strong> ${data.order_type}</p>
              <p><strong>Total:</strong> $${data.total_amount.toFixed(2)}</p>
              <p><strong>Items:</strong> ${data.items.length} items</p>
            ` : `
              <h3>Reservation Request</h3>
              <p><strong>Customer:</strong> ${data.customer_name}</p>
              <p><strong>Phone:</strong> ${data.customer_phone}</p>
              <p><strong>Date:</strong> ${new Date(data.reservation_date).toLocaleDateString()}</p>
              <p><strong>Time:</strong> ${data.reservation_time}</p>
              <p><strong>Party Size:</strong> ${data.party_size} people</p>
            `}
            
            <div style="margin-top: 20px; padding: 15px; background: #FFF8DC; border-radius: 5px;">
              <p style="margin: 0;"><strong>Action Required:</strong> Please check the admin dashboard to ${isOrder ? 'process this order' : 'confirm this reservation'}.</p>
            </div>
          </div>
        </div>
      `,
      text: `New ${type} received from ${data.customer_name} (${data.customer_phone})`
    };

    await this.sendEmail(template);
  }
}