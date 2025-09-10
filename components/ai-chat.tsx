'use client';

import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { MessageCircle, Mic, Send, X } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function AIChat() {
  const { isChatOpen, setIsChatOpen, menuItems } = useStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your Redvers Tap 'n Grill assistant. I can help you find the perfect dish, answer questions about our menu, or build a custom meal just for you. What can I help with today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const quickChips = [
    "What's spicy?",
    "Vegan options?",
    "Today's special?",
    "Build my meal",
    "Popular dishes"
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true);
      try {
        recognitionRef.current.start();
      } catch (error) {
        setIsListening(false);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  const handleSend = async (messageText?: string) => {
    const text = messageText || input.trim();
    if (!text || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Simulate AI response - in production, this would call your API
      const response = await simulateAIResponse(text, menuItems);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Sorry, I'm having trouble right now. Please try again or call us at (306) 555-1234.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateAIResponse = async (userMessage: string, menuItems: any[]): Promise<string> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const message = userMessage.toLowerCase();

    if (message.includes('spicy')) {
      const spicyItems = menuItems.filter(item => item.spicyLevel && item.spicyLevel > 0);
      if (spicyItems.length > 0) {
        return `Here are our spicy options:\n\n${spicyItems.slice(0, 3).map(item => 
          `• ${item.name} - $${item.price} (Spice level: ${item.spicyLevel}/3)`
        ).join('\n')}\n\nWould you like more details about any of these?`;
      }
    }

    if (message.includes('vegan') || message.includes('vegetarian')) {
      const vegItems = menuItems.filter(item => item.isVegan || item.isVeg);
      if (vegItems.length > 0) {
        return `Great! Here are our vegetarian and vegan options:\n\n${vegItems.slice(0, 4).map(item => 
          `• ${item.name} - $${item.price} ${item.isVegan ? '(Vegan)' : '(Vegetarian)'}`
        ).join('\n')}\n\nAll are made fresh daily!`;
      }
    }

    if (message.includes('special') || message.includes('today')) {
      return "Today's special is our Weekend Pizza Special - buy any large pizza and get 20% off your second pizza! We also have happy hour drinks from 3-5 PM with 50% off all cold beverages.";
    }

    if (message.includes('build') || message.includes('meal')) {
      return "I'd love to help build the perfect meal for you! Tell me:\n\n• Are you looking for vegetarian or non-vegetarian?\n• How spicy do you like your food? (mild, medium, hot)\n• What's your budget range?\n• Any dietary restrictions?\n\nOnce I know your preferences, I can suggest the perfect combination!";
    }

    if (message.includes('popular') || message.includes('recommend')) {
      const popularItems = ['chicken-popcorn', 'buffalo-chicken-pizza', 'crispy-chicken-burger', 'rajma'];
      const recommendations = menuItems.filter(item => popularItems.includes(item.id));
      return `Our most popular dishes are:\n\n${recommendations.map(item => 
        `• ${item.name} - $${item.price}`
      ).join('\n')}\n\nThese are customer favorites and always fresh!`;
    }

    if (message.includes('hour') || message.includes('open')) {
      return "We're open:\n• Monday-Thursday: 10AM-10PM\n• Friday-Saturday: 10AM-11PM\n• Sunday: 11AM-9PM\n\nCurrently accepting orders for pickup and delivery!";
    }

    if (message.includes('location') || message.includes('address')) {
      return "We're located at 123 Main Street, Redvers, SK S0C 2H0. You can call us at (306) 555-1234 or place an order online for pickup or delivery!";
    }

    return "I can help you with our menu, recommendations, hours, location, and building custom meals. What would you like to know more about?";
  };

  return (
    <>
      {/* Floating Chat Button */}
      <Button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-red-600 hover:bg-red-700 shadow-lg z-40"
        size="sm"
      >
        <MessageCircle size={24} />
      </Button>

      {/* Chat Panel */}
      <Sheet open={isChatOpen} onOpenChange={setIsChatOpen}>
        <SheetContent side="right" className="w-full sm:w-[400px] p-0">
          <SheetHeader className="p-4 border-b">
            <SheetTitle className="flex items-center space-x-2">
              <MessageCircle className="text-red-600" size={20} />
              <span>AI Concierge</span>
            </SheetTitle>
          </SheetHeader>

          <div className="flex flex-col h-[calc(100vh-80px)]">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <Card
                    className={`max-w-[80%] ${
                      message.role === 'user'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-100'
                    }`}
                  >
                    <CardContent className="p-3">
                      <p className="text-sm whitespace-pre-line">{message.content}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <Card className="bg-gray-100">
                    <CardContent className="p-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Chips */}
            <div className="p-4 border-t">
              <div className="flex flex-wrap gap-2 mb-4">
                {quickChips.map((chip) => (
                  <Badge
                    key={chip}
                    variant="outline"
                    className="cursor-pointer hover:bg-red-50 hover:border-red-200"
                    onClick={() => handleSend(chip)}
                  >
                    {chip}
                  </Badge>
                ))}
              </div>

              {/* Input */}
              <div className="flex space-x-2">
                <div className="flex-1 relative">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about our menu..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    className="pr-10"
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    className={`absolute right-1 top-1 h-8 w-8 ${
                      isListening ? 'text-red-600 bg-red-50' : 'text-gray-400'
                    }`}
                    onClick={isListening ? stopListening : startListening}
                    disabled={typeof window === 'undefined' || !('webkitSpeechRecognition' in window)}
                  >
                    <Mic size={16} />
                  </Button>
                </div>
                <Button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  className="bg-red-600 hover:bg-red-700"
                  size="sm"
                >
                  <Send size={16} />
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}