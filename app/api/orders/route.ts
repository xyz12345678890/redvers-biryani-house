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

    const orderData = await request.json();
    
    // Create order in database
    const order = await DatabaseService.createOrder(orderData);
    
    // Send confirmation email to customer
    if (orderData.customer_email) {
      await EmailService.sendOrderConfirmation(order);
    } else {
      // Send to admin if no customer email provided
      await EmailService.sendOrderConfirmation({
        ...order,
        customer_email: 'npb.guru'
      });
    }
    
    // Send notification to admin
    await EmailService.sendAdminNotification('order', order);
    
    return NextResponse.json({ success: true, order });
  } catch (error) {
    console.error('Order creation failed:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const orders = await DatabaseService.getOrders();
    return NextResponse.json({ success: true, orders });
  } catch (error) {
    console.error('Failed to fetch orders:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}