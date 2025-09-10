import { NextRequest, NextResponse } from 'next/server';
import { DatabaseService } from '@/lib/database';

export async function GET() {
  try {
    // Check if required services are available
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://placeholder.supabase.co') {
      return NextResponse.json(
        { success: false, error: 'Database not configured' },
        { status: 503 }
      );
    }

    const [menuItems, categories] = await Promise.all([
      DatabaseService.getMenuItems(),
      DatabaseService.getCategories()
    ]);
    
    return NextResponse.json({ 
      success: true, 
      menuItems, 
      categories 
    });
  } catch (error) {
    console.error('Failed to fetch menu:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch menu' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const itemData = await request.json();
    const menuItem = await DatabaseService.createMenuItem(itemData);
    
    return NextResponse.json({ success: true, menuItem });
  } catch (error) {
    console.error('Failed to create menu item:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create menu item' },
      { status: 500 }
    );
  }
}