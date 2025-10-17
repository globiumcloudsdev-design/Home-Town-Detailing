// components/email-templates/BookingConfirmation.jsx
import React from 'react';

const BookingConfirmationEmail = ({ bookingData }) => {
  const { 
    bookingId, 
    formData, 
    totalPrice, 
    discountedPrice,
    discountApplied,
    discountPercent,
    promoCode 
  } = bookingData;

  return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Confirmation - Home Town Detailing</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f9f9f9;
        }
        
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: #ffffff;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .header {
            background: linear-gradient(135deg, #059669, #1e293b);
            color: white;
            padding: 30px 20px;
            text-align: center;
        }
        
        .header h1 {
            font-size: 28px;
            margin-bottom: 10px;
            color: #10b981;
        }
        
        .booking-id {
            background: rgba(16, 185, 129, 0.2);
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: bold;
            display: inline-block;
            margin-top: 10px;
        }
        
        .content {
            padding: 30px;
        }
        
        .section {
            margin-bottom: 25px;
            padding: 20px;
            background: #f8fafc;
            border-radius: 8px;
            border-left: 4px solid #059669;
        }
        
        .section-title {
            color: #1e293b;
            font-size: 18px;
            margin-bottom: 15px;
            font-weight: bold;
        }
        
        .vehicle-card {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 15px;
        }
        
        .vehicle-header {
            display: flex;
            justify-content: between;
            align-items: center;
            margin-bottom: 10px;
        }
        
        .vehicle-type {
            font-weight: bold;
            color: #1e293b;
        }
        
        .vehicle-price {
            color: #10b981;
            font-weight: bold;
        }
        
        .detail-row {
            display: flex;
            margin-bottom: 8px;
        }
        
        .detail-label {
            font-weight: bold;
            color: #64748b;
            min-width: 120px;
        }
        
        .detail-value {
            color: #1e293b;
        }
        
        .appointment-details {
            background: linear-gradient(135deg, #d1fae5, #a7f3d0);
            padding: 20px;
            border-radius: 8px;
            text-align: center;
        }
        
        .appointment-date {
            font-size: 20px;
            font-weight: bold;
            color: #1e293b;
            margin-bottom: 5px;
        }
        
        .appointment-time {
            font-size: 18px;
            color: #64748b;
        }
        
        .pricing-summary {
            background: #f0fdf4;
            border: 1px solid #bbf7d0;
            border-radius: 8px;
            padding: 20px;
        }
        
        .price-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            padding-bottom: 10px;
            border-bottom: 1px solid #e2e8f0;
        }
        
        .total-row {
            font-size: 18px;
            font-weight: bold;
            color: #1e293b;
            border-bottom: none;
            margin-top: 10px;
            padding-top: 10px;
            border-top: 2px solid #e2e8f0;
        }
        
        .discount {
            color: #10b981;
        }
        
        .footer {
            background: #1e293b;
            color: white;
            padding: 20px;
            text-align: center;
        }
        
        .contact-info {
            margin-top: 15px;
            font-size: 14px;
            color: #cbd5e1;
        }
        
        .thank-you {
            text-align: center;
            margin: 20px 0;
            font-size: 16px;
            color: #64748b;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🏠 Booking Confirmed!</h1>
            <p>Thank you for choosing Home Town Detailing</p>
            <div class="booking-id">Booking ID: ${bookingId}</div>
        </div>
        
        <div class="content">
            <div class="appointment-details">
                <div class="appointment-date">
                    ${new Date(formData.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    })}
                </div>
                <div class="appointment-time">${formData.timeSlot}</div>
            </div>
            
            <div class="section">
                <div class="section-title">📅 Appointment Summary</div>
                <div class="detail-row">
                    <div class="detail-label">Date:</div>
                    <div class="detail-value">${new Date(formData.date).toLocaleDateString()}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Time:</div>
                    <div class="detail-value">${formData.timeSlot}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Location:</div>
                    <div class="detail-value">${formData.address}, ${formData.city}, ${formData.state} ${formData.zip}</div>
                </div>
            </div>
            
            <div class="section">
                <div class="section-title">🚗 Vehicle Details</div>
                ${formData.vehicleBookings.map((vehicle, index) => {
                  const serviceType = bookingData.serviceTypes?.find(st => st.id === vehicle.serviceType);
                  const mainService = bookingData.mainServices?.find(ms => ms.id === vehicle.mainService);
                  let selectedPackage;
                  let packagePrice = 0;

                  if (mainService) {
                    selectedPackage = mainService.packages.find(p => p.id === vehicle.package);
                  } else if (serviceType?.variants && vehicle.variant) {
                    const variant = serviceType.variants.find(v => v.id === vehicle.variant);
                    selectedPackage = variant?.packages.find(p => p.id === vehicle.package);
                  } else {
                    selectedPackage = serviceType?.packages?.find(p => p.id === vehicle.package);
                  }

                  if (selectedPackage) {
                    packagePrice = typeof selectedPackage.price === 'string' ? Number(selectedPackage.price) || 0 : selectedPackage.price;
                    if (selectedPackage.pricingType === "perFoot" && vehicle.vehicleLength) {
                      packagePrice *= parseFloat(vehicle.vehicleLength);
                    }
                  }

                  return `
                    <div class="vehicle-card">
                        <div class="vehicle-header">
                            <div class="vehicle-type">Vehicle ${index + 1}</div>
                            <div class="vehicle-price">$${packagePrice.toFixed(2)}</div>
                        </div>
                        <div class="detail-row">
                            <div class="detail-label">Service Type:</div>
                            <div class="detail-value">${mainService?.name || serviceType?.name || 'N/A'}</div>
                        </div>
                        <div class="detail-row">
                            <div class="detail-label">Package:</div>
                            <div class="detail-value">${selectedPackage?.name || 'N/A'}</div>
                        </div>
                        <div class="detail-row">
                            <div class="detail-label">Vehicle:</div>
                            <div class="detail-value">${vehicle.vehicleYear} ${vehicle.vehicleMake} ${vehicle.vehicleModel}</div>
                        </div>
                        <div class="detail-row">
                            <div class="detail-label">Color:</div>
                            <div class="detail-value">${vehicle.vehicleColor}</div>
                        </div>
                        ${vehicle.vehicleLength ? `
                        <div class="detail-row">
                            <div class="detail-label">Length:</div>
                            <div class="detail-value">${vehicle.vehicleLength} ft</div>
                        </div>
                        ` : ''}
                    </div>
                  `;
                }).join('')}
            </div>
            
            <div class="section">
                <div class="section-title">💰 Pricing Summary</div>
                <div class="pricing-summary">
                    <div class="price-row">
                        <span>Subtotal (${formData.vehicleBookings.length} vehicles):</span>
                        <span>$${totalPrice.toFixed(2)}</span>
                    </div>
                    ${discountApplied ? `
                    <div class="price-row discount">
                        <span>Promo Code (${promoCode}):</span>
                        <span>-${discountPercent}%</span>
                    </div>
                    <div class="price-row discount">
                        <span>Discount Amount:</span>
                        <span>-$${(totalPrice - discountedPrice).toFixed(2)}</span>
                    </div>
                    ` : ''}
                    <div class="price-row total-row">
                        <span>Total Amount:</span>
                        <span>$${discountedPrice.toFixed(2)}</span>
                    </div>
                </div>
            </div>
            
            <div class="section">
                <div class="section-title">📋 Contact Information</div>
                <div class="detail-row">
                    <div class="detail-label">Name:</div>
                    <div class="detail-value">${formData.firstName} ${formData.lastName}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Email:</div>
                    <div class="detail-value">${formData.email}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Phone:</div>
                    <div class="detail-value">${formData.phone}</div>
                </div>
            </div>
            
            ${formData.notes ? `
            <div class="section">
                <div class="section-title">📝 Special Instructions</div>
                <p>${formData.notes}</p>
            </div>
            ` : ''}
            
            <div class="thank-you">
                <p><strong>Thank you for choosing Home Town Detailing!</strong></p>
                <p>We're excited to serve you and make your vehicle look its best.</p>
                <p>If you have any questions, please don't hesitate to contact us.</p>
            </div>
        </div>
        
        <div class="footer">
            <p><strong>Home Town Detailing</strong></p>
            <div class="contact-info">
                <p>📍 Your Local Auto Detailing Experts</p>
                <p>📞 ${formData.phone.replace('+1 ', '')} | ✉️ ${formData.email}</p>
                <p style="margin-top: 10px; font-size: 12px; color: #94a3b8;">
                    We bring professional detailing services to your hometown!
                </p>
            </div>
        </div>
    </div>
</body>
</html>
  `;
};

export default BookingConfirmationEmail;