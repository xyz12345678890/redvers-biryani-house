'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { loadSeedData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Plus, Minus, Trash2, Clock, Car, Store } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

export default function OrderPage() {
  const { 
    cartItems, 
    menuItems, 
    updateCartItem, 
    removeFromCart, 
    getCartTotal, 
    clearCart,
    addOrder,
    setMenuItems 
  } = useStore();

  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  const [scheduledTime, setScheduledTime] = useState('');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    email: '',
    notes: ''
  });
  const [tip, setTip] = useState(0);

  useEffect(() => {
    const data = loadSeedData();
    setMenuItems(data.menuItems);
  }, [setMenuItems]);

  const subtotal = getCartTotal(menuItems);
  const tax = subtotal * 0.11; // 11% tax (Saskatchewan GST + PST)
  const total = subtotal + tax + tip;

  const handleQuantityChange = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(itemId);
    } else {
      updateCartItem(itemId, { qty: newQty });
    }
  };

  const handlePlaceOrder = () => {
    if (!customerInfo.name || !customerInfo.phone) {
      toast.error('Please fill in your name and phone number');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    const order = {
      id: Date.now().toString(),
      items: cartItems,
      customerName: customerInfo.name,
      customerPhone: customerInfo.phone,
      customerEmail: customerInfo.email,
      orderType,
      scheduledTime: scheduledTime || undefined,
      total,
      status: 'new' as const,
      createdAt: new Date().toISOString(),
      notes: customerInfo.notes
    };

    addOrder(order);
    clearCart();
    
    toast.success('Order placed successfully!', {
      description: `Order #${order.id.slice(-4)} - We'll contact you soon`
    });

    // Reset form
    setCustomerInfo({ name: '', phone: '', email: '', notes: '' });
    setScheduledTime('');
    setTip(0);
  };

  const generateTimeSlots = () => {
    const slots = [];
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    // Start from next 30-minute interval
    let startHour = currentHour;
    let startMinute = currentMinute < 30 ? 30 : 0;
    if (startMinute === 0) startHour += 1;
    
    // Generate slots for next 8 hours
    for (let i = 0; i < 16; i++) {
      const hour = (startHour + Math.floor(i / 2)) % 24;
      const minute = (startMinute + (i % 2) * 30) % 60;
      
      if (hour >= 10 && hour < 22) { // Restaurant hours
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const label = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute)
          .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
        slots.push({ value: time, label });
      }
    }
    
    return slots;
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Cart</h1>
          <div className="bg-gray-50 rounded-2xl p-12">
            <p className="text-gray-500 text-lg mb-6">Your cart is empty</p>
            <Link href="/menu">
              <Button className="bg-red-600 hover:bg-red-700">
                Browse Menu
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Your Order</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Cart Items */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Cart Items</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearCart}
                    className="text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={16} className="mr-1" />
                    Clear Cart
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cartItems.map((cartItem) => {
                    const menuItem = menuItems.find(item => item.id === cartItem.itemId);
                    if (!menuItem) return null;

                    return (
                      <div key={cartItem.itemId} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                        <img
                          src={menuItem.img || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'}
                          alt={menuItem.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1">
                          <h3 className="font-medium">{menuItem.name}</h3>
                          <p className="text-sm text-gray-600">${menuItem.price.toFixed(2)} each</p>
                          {cartItem.notes && (
                            <p className="text-sm text-gray-500 italic">Note: {cartItem.notes}</p>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(cartItem.itemId, cartItem.qty - 1)}
                          >
                            <Minus size={16} />
                          </Button>
                          <span className="w-8 text-center">{cartItem.qty}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(cartItem.itemId, cartItem.qty + 1)}
                          >
                            <Plus size={16} />
                          </Button>
                        </div>
                        
                        <div className="text-right">
                          <span className="font-bold">${(menuItem.price * cartItem.qty).toFixed(2)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Details */}
          <div className="space-y-6">
            {/* Order Type */}
            <Card>
              <CardHeader>
                <CardTitle>Order Type</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={orderType} onValueChange={(value) => setOrderType(value as 'pickup' | 'delivery')}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="pickup" className="flex items-center space-x-2">
                      <Store size={16} />
                      <span>Pickup</span>
                    </TabsTrigger>
                    <TabsTrigger value="delivery" className="flex items-center space-x-2">
                      <Car size={16} />
                      <span>Delivery</span>
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
                
                {orderType === 'pickup' && (
                  <p className="text-sm text-gray-600 mt-2">
                    123 Main Street, Redvers, SK S0C 2H0
                  </p>
                )}
                
                {orderType === 'delivery' && (
                  <p className="text-sm text-gray-600 mt-2">
                    Delivery available within Redvers area. Additional fees may apply.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Schedule Time */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock size={20} />
                  <span>Schedule Time</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={scheduledTime} onValueChange={setScheduledTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="ASAP (or select a time)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">ASAP</SelectItem>
                    {generateTimeSlots().map((slot) => (
                      <SelectItem key={slot.value} value={slot.value}>
                        {slot.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo(prev => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo(prev => ({ ...prev, phone: e.target.value }))}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email (optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="notes">Special Instructions</Label>
                  <Textarea
                    id="notes"
                    value={customerInfo.notes}
                    onChange={(e) => setCustomerInfo(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Any special requests or instructions..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tip */}
            <Card>
              <CardHeader>
                <CardTitle>Add Tip</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-2">
                  {[0, subtotal * 0.15, subtotal * 0.18, subtotal * 0.20].map((amount) => (
                    <Button
                      key={amount}
                      variant={tip === amount ? "default" : "outline"}
                      onClick={() => setTip(amount)}
                      className={tip === amount ? "bg-red-600" : ""}
                    >
                      {amount === 0 ? 'No Tip' : `${Math.round((amount / subtotal) * 100)}%`}
                    </Button>
                  ))}
                </div>
                {tip > 0 && (
                  <p className="text-sm text-gray-600 mt-2">
                    Tip amount: ${tip.toFixed(2)}
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (11%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  {tip > 0 && (
                    <div className="flex justify-between">
                      <span>Tip</span>
                      <span>${tip.toFixed(2)}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                
                <Button 
                  onClick={handlePlaceOrder}
                  className="w-full mt-6 bg-red-600 hover:bg-red-700 text-lg py-6"
                >
                  Place Order - ${total.toFixed(2)}
                </Button>
                
                <p className="text-xs text-gray-500 text-center mt-2">
                  You will be contacted for payment confirmation
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}