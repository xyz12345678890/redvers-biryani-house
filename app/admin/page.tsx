'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { loadSeedData, saveData } from '@/lib/data';
import { MenuItem, Category } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Lock, X, Check } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminPage() {
  const {
    isAdminAuthenticated,
    setIsAdminAuthenticated,
    menuItems,
    categories,
    setMenuItems,
    setCategories
  } = useStore();

  const [pin, setPin] = useState('');
  const [isAddDishOpen, setIsAddDishOpen] = useState(false);
  const [newDish, setNewDish] = useState({
    name: '',
    price: '',
    category: '',
    description: ''
  });
  const [promotion, setPromotion] = useState('');

  useEffect(() => {
    if (isAdminAuthenticated) {
      const data = loadSeedData();
      setMenuItems(data.menuItems);
      setCategories(data.categories);
    }
  }, [isAdminAuthenticated, setMenuItems, setCategories]);

  const handleLogin = () => {
    if (pin === '1234') {
      setIsAdminAuthenticated(true);
      toast.success('✅ Admin access granted');
    } else {
      toast.error('❌ Wrong PIN');
    }
    setPin('');
  };

  const handleAddDish = () => {
    if (!newDish.name || !newDish.price || !newDish.category) {
      toast.error('❌ Please fill all fields');
      return;
    }

    const data = loadSeedData();
    const dish: MenuItem = {
      id: Date.now().toString(),
      name: newDish.name,
      desc: newDish.description || `Delicious ${newDish.name}`,
      price: parseFloat(newDish.price),
      category: newDish.category,
      tags: [],
      available: true,
      isVeg: newDish.category.includes('vegetarian') || newDish.category.includes('breakfast'),
      isVegan: false,
      spicyLevel: 0
    };

    data.menuItems.push(dish);
    setMenuItems(data.menuItems);
    saveData(data);
    
    toast.success(`✅ ${newDish.name} added to menu!`);
    setNewDish({ name: '', price: '', category: '', description: '' });
    setIsAddDishOpen(false);
  };

  const toggleStock = (itemId: string) => {
    const data = loadSeedData();
    const item = data.menuItems.find((item: MenuItem) => item.id === itemId);
    if (item) {
      item.available = !item.available;
      data.menuItems = data.menuItems.map((i: MenuItem) => i.id === itemId ? item : i);
      setMenuItems(data.menuItems);
      saveData(data);
      
      toast.success(item.available ? 
        `✅ ${item.name} is now AVAILABLE` : 
        `❌ ${item.name} is now OUT OF STOCK`
      );
    }
  };

  const savePromotion = () => {
    const data = loadSeedData();
    if (!data.specials) data.specials = [];
    
    const newPromo = {
      id: Date.now().toString(),
      title: 'Today\'s Special',
      desc: promotion,
      start: new Date().toISOString().split('T')[0]
    };
    
    data.specials.unshift(newPromo);
    saveData(data);
    toast.success('✅ Promotion added!');
    setPromotion('');
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="text-center bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center justify-center space-x-2 text-2xl">
              <Lock size={28} />
              <span>Restaurant Admin</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6">
              <div>
                <Label htmlFor="pin" className="text-lg font-medium">Enter PIN</Label>
                <Input
                  id="pin"
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="Enter 4-digit PIN"
                  className="text-2xl text-center py-4 mt-2"
                />
              </div>
              <Button onClick={handleLogin} className="w-full bg-red-600 hover:bg-red-700 text-xl py-4">
                🔓 Login
              </Button>
              <p className="text-center text-gray-500">
                Demo PIN: <strong>1234</strong>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">🍛 Restaurant Manager</h1>
            <p className="text-gray-600 text-lg">Simple tools for daily operations</p>
          </div>
          <Button
            onClick={() => setIsAdminAuthenticated(false)}
            variant="outline"
            className="text-red-600 border-red-200 hover:bg-red-50 text-lg px-6 py-3"
          >
            🚪 Logout
          </Button>
        </div>

        <Tabs defaultValue="add-dish" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-16 text-lg">
            <TabsTrigger value="add-dish" className="text-lg">➕ Add Dish</TabsTrigger>
            <TabsTrigger value="stock" className="text-lg">📦 Manage Stock</TabsTrigger>
            <TabsTrigger value="promotion" className="text-lg">🎉 Promotions</TabsTrigger>
          </TabsList>

          {/* ADD DISH TAB */}
          <TabsContent value="add-dish" className="space-y-6">
            <Card className="shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white">
                <CardTitle className="text-2xl">➕ Add New Dish to Menu</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-lg font-medium">Dish Name *</Label>
                    <Input
                      value={newDish.name}
                      onChange={(e) => setNewDish(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Chicken Biryani"
                      className="text-lg py-3 mt-2"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-lg font-medium">Price *</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={newDish.price}
                      onChange={(e) => setNewDish(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="e.g., 15.99"
                      className="text-lg py-3 mt-2"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-lg font-medium">Category *</Label>
                    <Select value={newDish.category} onValueChange={(value) => setNewDish(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger className="text-lg py-3 mt-2">
                        <SelectValue placeholder="Choose category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="indian-breakfast">🌅 Indian Breakfast</SelectItem>
                        <SelectItem value="biryani">🍛 Biryani</SelectItem>
                        <SelectItem value="curries">🍲 Curries</SelectItem>
                        <SelectItem value="tandoor">🔥 Tandoor Items</SelectItem>
                        <SelectItem value="vegetarian">🥬 Vegetarian</SelectItem>
                        <SelectItem value="snacks">🍿 Snacks</SelectItem>
                        <SelectItem value="drinks">🥤 Drinks</SelectItem>
                        <SelectItem value="desserts">🍰 Desserts</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-lg font-medium">Description (Optional)</Label>
                    <Input
                      value={newDish.description}
                      onChange={(e) => setNewDish(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Brief description"
                      className="text-lg py-3 mt-2"
                    />
                  </div>
                </div>
                
                <Button 
                  onClick={handleAddDish}
                  className="w-full mt-8 bg-green-600 hover:bg-green-700 text-xl py-4"
                  disabled={!newDish.name || !newDish.price || !newDish.category}
                >
                  ✅ Add Dish to Menu
                </Button>
              </CardContent>
            </Card>

            {/* Quick Add Examples */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">🚀 Quick Add Examples</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'Idli (2 pcs)', price: '6.99', category: 'indian-breakfast' },
                    { name: 'Dosa', price: '8.99', category: 'indian-breakfast' },
                    { name: 'Chicken Biryani', price: '16.99', category: 'biryani' },
                    { name: 'Butter Chicken', price: '15.99', category: 'curries' }
                  ].map((dish, idx) => (
                    <Button
                      key={idx}
                      variant="outline"
                      onClick={() => setNewDish({ ...dish, description: '' })}
                      className="text-left p-4 h-auto"
                    >
                      <div>
                        <div className="font-medium">{dish.name}</div>
                        <div className="text-sm text-gray-500">${dish.price} • {dish.category}</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* STOCK MANAGEMENT TAB */}
          <TabsContent value="stock" className="space-y-6">
            <Card className="shadow-xl">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                <CardTitle className="text-2xl">📦 Mark Items In/Out of Stock</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {menuItems.map((item) => (
                    <Card key={item.id} className={`${item.available ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-lg">{item.name}</h3>
                            <p className="text-gray-600">${item.price.toFixed(2)}</p>
                          </div>
                          <Badge variant={item.available ? "default" : "destructive"} className="text-sm">
                            {item.available ? '✅ Available' : '❌ Out of Stock'}
                          </Badge>
                        </div>
                        
                        <Button
                          onClick={() => toggleStock(item.id)}
                          className={`w-full text-lg py-3 ${
                            item.available 
                              ? 'bg-red-600 hover:bg-red-700' 
                              : 'bg-green-600 hover:bg-green-700'
                          }`}
                        >
                          {item.available ? '❌ Mark Out of Stock' : '✅ Mark Available'}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* PROMOTIONS TAB */}
          <TabsContent value="promotion" className="space-y-6">
            <Card className="shadow-xl">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
                <CardTitle className="text-2xl">🎉 Add Today's Promotion</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <Label className="text-lg font-medium">Promotion Text</Label>
                    <Textarea
                      value={promotion}
                      onChange={(e) => setPromotion(e.target.value)}
                      placeholder="e.g., 20% off all Biryani today! Limited time offer."
                      className="text-lg py-3 mt-2 min-h-[100px]"
                    />
                  </div>
                  
                  <Button 
                    onClick={savePromotion}
                    disabled={!promotion.trim()}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-xl py-4"
                  >
                    🎉 Add Promotion
                  </Button>
                </div>

                {/* Quick Promotion Examples */}
                <div className="mt-8">
                  <h3 className="text-lg font-medium mb-4">🚀 Quick Promotion Ideas:</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      "20% off all Biryani today only!",
                      "Buy 1 Get 1 Free on all drinks",
                      "Free dessert with any main course",
                      "Happy Hour: 50% off appetizers 3-5 PM",
                      "Weekend Special: Family meal for $39.99"
                    ].map((promo, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        onClick={() => setPromotion(promo)}
                        className="text-left p-3 h-auto justify-start"
                      >
                        {promo}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}