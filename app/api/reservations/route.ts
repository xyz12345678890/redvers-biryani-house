import { NextRequest, NextResponse } from 'next/server';
import { DatabaseService } from '@/lib/database';
import { EmailService } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    // Check if required services are available
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://placeholder.supabase.co') {
      return NextResponse.json(
        { success: false, error: 'Database not configured' },
        { status: 503 }
      );
    }

    const reservationData = await request.json();
    
    // Create reservation in database
    const reservation = await DatabaseService.createReservation(reservationData);
    
    // Send confirmation email to customer
    if (reservationData.customer_email) {
      await EmailService.sendReservationConfirmation(reservation);
    } else {
      // Send to admin if no customer email provided
      await EmailService.sendReservationConfirmation({
        ...reservation,
        customer_email: 'npb.guru'
      });
    }
    
    // Send notification to admin
    await EmailService.sendAdminNotification('reservation', reservation);
    
    return NextResponse.json({ success: true, reservation });
  } catch (error) {
    console.error('Reservation creation failed:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create reservation' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const reservations = await DatabaseService.getReservations();
    return NextResponse.json({ success: true, reservations });
  } catch (error) {
    console.error('Failed to fetch reservations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch reservations' },
      { status: 500 }
    );
  }
}