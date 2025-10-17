
// import { NextResponse } from 'next/server';
// import { MongoClient } from 'mongodb';

// const MONGODB_URI = process.env.MONGODB_URI;
// const client = new MongoClient(MONGODB_URI);

// export async function POST(request) {
//   try {
//     const bookingData = await request.json();
    
//     await client.connect();
//     const database = client.db('car-detailing');
//     const bookings = database.collection('bookings');
    
//     const result = await bookings.insertOne(bookingData);
    
//     return NextResponse.json({ 
//       success: true, 
//       message: 'Booking saved successfully',
//       bookingId: bookingData.bookingId 
//     });
    
//   } catch (error) {
//     console.error('Database error:', error);
//     return NextResponse.json(
//       { error: 'Failed to save booking' },
//       { status: 500 }
//     );
//   } finally {
//     await client.close();
//   }
// }