'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { MenuItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Minus, Flame, Leaf } from 'lucide-react';
import { toast } from 'sonner';

interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const { addToCart } = useStore();
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  const handleAddToCart = () => {
    addToCart({
      itemId: item.id,
      qty: quantity,
      notes: notes.trim() || undefined
    });
    
    toast.success(`Added ${item.name} to cart!`);
    setIsCustomizeOpen(false);
    setQuantity(1);
    setNotes('');
  };

  const quickAdd = () => {
    addToCart({
      itemId: item.id,
      qty: 1
    });
    toast.success(`Added ${item.name} to cart!`);
  };

  const getSpicyIndicator = () => {
    if (!item.spicyLevel) return null;
    return (
      <div className="flex items-center space-x-1">
        {[...Array(item.spicyLevel)].map((_, i) => (
          <Flame key={i} size={12} className="text-red-500" />
        ))}
      </div>
    );
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
      <CardHeader className="p-0">
        {item.img && (
          <div className="relative h-48 overflow-hidden rounded-t-lg">
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {!item.available && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <Badge variant="destructive" className="text-sm">Out of Stock</Badge>
              </div>
            )}
          </div>
        )}
      </CardHeader>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-lg">{item.name}</h3>
            <span className="font-bold text-red-600 text-lg">${item.price.toFixed(2)}</span>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm line-clamp-2">{item.desc}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {item.isVegan && (
              <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                <Leaf size={10} className="mr-1" />
                Vegan
              </Badge>
            )}
            {item.isVeg && !item.isVegan && (
              <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                <Leaf size={10} className="mr-1" />
                Vegetarian
              </Badge>
            )}
            {getSpicyIndicator()}
            {item.tags.slice(0, 2).map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Actions */}
          <div className="flex space-x-2 pt-2">
            <Button
              onClick={quickAdd}
              disabled={!item.available}
              className="flex-1 bg-red-600 hover:bg-red-700"
              size="sm"
            >
              <Plus size={16} className="mr-1" />
              Add to Cart
            </Button>
            
            <Dialog open={isCustomizeOpen} onOpenChange={setIsCustomizeOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  disabled={!item.available}
                  className="border-red-200 text-red-600 hover:bg-red-50"
                  size="sm"
                >
                  Customize
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Customize {item.name}</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Quantity</span>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                      >
                        <Minus size={16} />
                      </Button>
                      <span className="w-12 text-center font-medium">{quantity}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        <Plus size={16} />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Special Instructions</label>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any special requests? (e.g., extra spicy, no onions)"
                      className="mt-1"
                      rows={3}
                    />
                  </div>

                  <div className="flex justify-between items-center pt-4">
                    <span className="font-bold">Total: ${(item.price * quantity).toFixed(2)}</span>
                    <Button onClick={handleAddToCart} className="bg-red-600 hover:bg-red-700">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}