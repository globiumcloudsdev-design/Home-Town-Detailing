import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    // Parse the request body
    const bookingData = await request.json();
    
    console.log('📦 Booking received:', {
      id: bookingData.bookingId,
      vehicles: bookingData.vehicleCount,
      customer: `${bookingData.formData.firstName} ${bookingData.formData.lastName}`,
      total: bookingData.totalPrice
    });

    // Here you would save to MongoDB
    // For now, just return success
    
    return NextResponse.json({
      success: true,
      message: 'Booking received successfully',
      bookingId: bookingData.bookingId,
      timestamp: new Date().toISOString()
    }, { status: 200 });

  } catch (error) {
    console.error('❌ Error processing booking:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Failed to process booking',
      details: error.message
    }, { status: 500 });
  }
}

// Optional: Add GET method to check if API is working
export async function GET() {
  return NextResponse.json({
    message: 'Booking API is working',
    timestamp: new Date().toISOString()
  });
}