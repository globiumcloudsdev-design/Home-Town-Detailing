// app/api/send-confirmation/route.js - YEH BANAYEIN
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const bookingData = await request.json();
    const { formData, bookingId, totalPrice, discountedPrice } = bookingData;

    // Simple email template (aap baad mein beautiful template add kar sakte hain)
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #1e40af; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f8fafc; }
          .booking-id { background: #fbbf24; color: #1f2937; padding: 10px; text-align: center; font-weight: bold; }
          .section { margin: 20px 0; padding: 15px; background: white; border-radius: 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ Booking Confirmed!</h1>
            <p>Decent Auto Detailing</p>
          </div>
          
          <div class="booking-id">
            Booking ID: ${bookingId}
          </div>
          
          <div class="content">
            <div class="section">
              <h3>📅 Appointment Details</h3>
              <p><strong>Date:</strong> ${new Date(formData.date).toLocaleDateString()}</p>
              <p><strong>Time:</strong> ${formData.timeSlot}</p>
              <p><strong>Location:</strong> ${formData.address}, ${formData.city}, ${formData.state}</p>
            </div>
            
            <div class="section">
              <h3>🚗 Vehicle Details</h3>
              ${formData.vehicleBookings.map((vehicle, index) => `
                <div style="margin-bottom: 15px; padding: 10px; border-left: 4px solid #3b82f6;">
                  <h4>Vehicle ${index + 1}</h4>
                  <p><strong>Vehicle:</strong> ${vehicle.vehicleYear} ${vehicle.vehicleMake} ${vehicle.vehicleModel}</p>
                  <p><strong>Color:</strong> ${vehicle.vehicleColor}</p>
                  <p><strong>Package:</strong> ${vehicle.package}</p>
                </div>
              `).join('')}
            </div>
            
            <div class="section">
              <h3>💰 Pricing</h3>
              <p><strong>Total Amount:</strong> $${discountedPrice.toFixed(2)}</p>
            </div>
            
            <div class="section">
              <p>Thank you for choosing Decent Auto Detailing! We'll see you on ${new Date(formData.date).toLocaleDateString()} at ${formData.timeSlot}.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    // Resend service use karein (free tier available)
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: 'Decent Auto Detailing <onboarding@resend.dev>',
        to: [formData.email],
        subject: `Booking Confirmed - ${bookingId}`,
        html: emailHtml,
      }),
    });

    if (resendResponse.ok) {
      return NextResponse.json({ 
        success: true, 
        message: 'Confirmation email sent successfully'
      });
    } else {
      // Agar email fail hui, toh bhi success response dein
      console.warn('Email sending failed, but booking was saved');
      return NextResponse.json({ 
        success: true, 
        message: 'Booking saved (email failed)' 
      });
    }

  } catch (error) {
    console.error('Email sending error:', error);
    // Email error par bhi success response dein
    return NextResponse.json({
      success: true, 
      message: 'Booking saved (email error)' 
    });
  }
}