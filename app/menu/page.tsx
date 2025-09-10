'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { loadSeedData } from '@/lib/data';
import { MenuItem, Category } from '@/types';
import { MenuCard } from '@/components/menu-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, Leaf, Flame } from 'lucide-react';

export default function MenuPage() {
  const { menuItems, categories, setMenuItems, setCategories, setSpecials } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    const data = loadSeedData();
    setMenuItems(data.menuItems);
    setCategories(data.categories);
    setSpecials(data.specials);
  }, [setMenuItems, setCategories, setSpecials]);

  const visibleCategories = categories.filter(cat => cat.visible).sort((a, b) => a.sort - b.sort);

  const filterItems = (items: MenuItem[]) => {
    return items.filter(item => {
      // Category filter
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }

      // Search filter
      if (searchTerm && !item.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !item.desc.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // Diet filters
      if (activeFilters.includes('vegetarian') && !item.isVeg) {
        return false;
      }
      if (activeFilters.includes('vegan') && !item.isVegan) {
        return false;
      }
      if (activeFilters.includes('spicy') && !item.spicyLevel) {
        return false;
      }

      return item.available;
    });
  };

  const filteredItems = filterItems(menuItems);

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const availableFilters = [
    { key: 'vegetarian', label: 'Vegetarian', icon: Leaf },
    { key: 'vegan', label: 'Vegan', icon: Leaf },
    { key: 'spicy', label: 'Spicy', icon: Flame }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Menu</h1>
          <p className="text-lg text-gray-600">Fresh ingredients, bold flavors, made with care</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Search dishes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2"
            />
          </div>

          {/* Diet Filters */}
          <div className="flex justify-center space-x-2 flex-wrap gap-2">
            {availableFilters.map(filter => {
              const Icon = filter.icon;
              return (
                <Badge
                  key={filter.key}
                  variant={activeFilters.includes(filter.key) ? "default" : "outline"}
                  className={`cursor-pointer px-3 py-1 ${
                    activeFilters.includes(filter.key)
                      ? 'bg-red-600 text-white'
                      : 'hover:bg-red-50 hover:border-red-200'
                  }`}
                  onClick={() => toggleFilter(filter.key)}
                >
                  <Icon size={14} className="mr-1" />
                  {filter.label}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:flex lg:w-auto lg:mx-auto mb-8">
            <TabsTrigger value="all" className="text-sm">All Items</TabsTrigger>
            {visibleCategories.map(category => (
              <TabsTrigger key={category.id} value={category.id} className="text-sm">
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={activeCategory} className="mt-6">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No items found matching your criteria.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveFilters([]);
                    setActiveCategory('all');
                  }}
                  className="mt-4"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map(item => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}