import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Send, Bot, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Replace with your actual Gemini API Key from Google AI Studio
const GEMINI_API_KEY = 'AIzaSyAA7zEO_u5j__8nx8qcVIKcHcRM5nKgEcQ';

type Message = {
  id: string;
  role: 'user' | 'bot';
  text: string;
  imageUrl?: string;
};

interface FashionBotProps {
  variant?: 'floating' | 'inline';
}

export function FashionBot({ variant = 'floating' }: FashionBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'bot',
      text: "Hi! I'm your AI Fashion Stylist. Tell me your preferences or upload a photo of yourself, and I'll recommend styles that suit your body type and vibe perfectly!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedImage(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = reader.result as string;
        // Strip the data:image/...;base64, part
        const base64 = base64String.split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  const sendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() && !selectedImage) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      imageUrl: imagePreview || undefined
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    
    const currentImage = selectedImage;
    const currentInput = input;
    
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';

    try {
      if (GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: Date.now().toString(),
            role: 'bot',
            text: "⚠️ I am not connected to Gemini yet! Please add your Gemini API Key in `src/components/chatbot/FashionBot.tsx` to enable AI responses."
          }]);
          setIsTyping(false);
        }, 1500);
        return;
      }

      let contents: any[] = [];
      
      if (currentImage) {
        const base64Image = await fileToBase64(currentImage);
        contents = [
          {
            role: "user",
            parts: [
              { text: currentInput || "Analyze this image and suggest fashion styles that suit my body type, skin tone, and overall personality." },
              {
                inline_data: {
                  mime_type: currentImage.type,
                  data: base64Image
                }
              }
            ]
          }
        ];
      } else {
        contents = [
          {
            role: "user",
            parts: [{ text: currentInput }]
          }
        ];
      }

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: contents,
          systemInstruction: {
            parts: [
              {
                text: "You are a highly skilled fashion stylist for the 'Lean Fashion' platform. Your goal is to analyze user queries or photos, determine their body type, skin tone, or personality, and recommend personalized clothing styles, colors, and cuts. Format your response clearly using markdown for readability. Be friendly, modern, and extremely helpful."
              }
            ]
          }
        })
      });

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }

      const botReply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't process that.";

      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'bot',
        text: botReply
      }]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'bot',
        text: "Sorry, I ran into an error connecting to the AI. Please try again later."
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const renderChatWindow = () => {
    if (!mounted) return null;
    return createPortal(
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pointer-events-none">
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
            />

            {/* Modal */}
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative z-10 w-full max-w-[450px] h-[650px] max-h-[85vh] bg-[#1A1A1A] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden pointer-events-auto"
            >

            {/* Header */}
            <div className="bg-black border-b border-white/10 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#D4FF00] rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-white font-bold tracking-wide uppercase text-sm">AI Stylist</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-white/50 uppercase tracking-wider">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/50 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0F0F0F]">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-3 ${
                    msg.role === 'user' 
                      ? 'bg-[#D4FF00] text-black rounded-tr-none' 
                      : 'bg-[#2A2A2A] text-white rounded-tl-none border border-white/5'
                  }`}>
                    {msg.imageUrl && (
                      <img 
                        src={msg.imageUrl} 
                        alt="Uploaded preview" 
                        className="w-full h-auto max-h-48 object-cover rounded-xl mb-2"
                      />
                    )}
                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-[#2A2A2A] rounded-2xl rounded-tl-none p-4 border border-white/5">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-[#D4FF00] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-[#D4FF00] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-[#D4FF00] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Image Preview Overlay */}
            {imagePreview && (
              <div className="px-4 py-2 bg-[#1A1A1A] border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={imagePreview} alt="Preview" className="w-10 h-10 object-cover rounded" />
                  <span className="text-xs text-white/70">Image attached</span>
                </div>
                <button 
                  onClick={() => {
                    setImagePreview(null);
                    setSelectedImage(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-white/70" />
                </button>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 bg-black border-t border-white/10">
              <form onSubmit={sendMessage} className="flex items-end gap-2">
                <div className="flex-1 bg-[#1A1A1A] border border-white/10 rounded-xl relative overflow-hidden transition-colors focus-within:border-[#D4FF00]/50">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask for style advice..."
                    className="w-full bg-transparent text-white text-sm p-3 max-h-32 min-h-[44px] resize-none focus:outline-none"
                    rows={1}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                  />
                  <div className="absolute right-2 bottom-2 flex gap-1 bg-[#1A1A1A]">
                    {/* Camera / Image Upload */}
                    <input 
                      type="file" 
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handleImageSelect}
                      className="hidden" 
                      id="image-upload"
                    />
                    <label 
                      htmlFor="image-upload"
                      className="p-1.5 text-white/40 hover:text-[#D4FF00] hover:bg-white/5 rounded-lg cursor-pointer transition-colors"
                      title="Upload Photo"
                    >
                      <ImageIcon className="w-4 h-4" />
                    </label>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={(!input.trim() && !selectedImage) || isTyping}
                  className="p-3 bg-[#D4FF00] text-black rounded-xl hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
    );
  };

  return (
    <>
      {/* Trigger Button */}
      {variant === 'floating' ? (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className={`fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#D4FF00] rounded-full flex items-center justify-center shadow-2xl border-2 border-black ${isOpen ? 'hidden' : ''}`}
        >
          <Bot className="w-7 h-7 text-black" />
        </motion.button>
      ) : (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="px-8 py-3 bg-[#D4FF00] text-black border border-[#D4FF00] text-sm uppercase tracking-wider hover:bg-white hover:border-white hover:text-black transition-all duration-300 flex items-center gap-2 font-medium"
        >
          <Bot className="w-4 h-4 text-black" />
          [ AI Stylist ]
        </motion.button>
      )}

      {/* Chat Window Portal */}
      {renderChatWindow()}
    </>
  );
}
