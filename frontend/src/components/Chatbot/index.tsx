import React, { useState, useEffect, useRef } from 'react';
import clsx from 'clsx';
import { Send, Bot, User, X } from 'lucide-react'; // Icons

export const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [selectedText, setSelectedText] = useState('');
    const endOfMessagesRef = useRef(null);

    // Capture User Selection
    useEffect(() => {
        const handleSelection = () => {
            const selection = window.getSelection();
            if (selection && selection.toString().length > 0) {
                setSelectedText(selection.toString());
            } else {
                setSelectedText('');
            }
        };

        document.addEventListener('mouseup', handleSelection);
        return () => document.removeEventListener('mouseup', handleSelection);
    }, []);

    // Scroll to bottom on new message
    useEffect(() => {
        endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input };
        const newMessages = [...messages, userMsg];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        try {
            // Send to FastAPI Backend
            const response = await fetch('http://localhost:8000/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversation_id: 'default', // Generate UUID in real app
                    messages: newMessages,
                    selected_text: selectedText
                })
            });

            if (!response.ok) throw new Error('Failed to get response');

            const data = await response.json();
            const botMsg = { role: 'assistant', content: data.reply };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            console.error(error);
            const errorMsg = { role: 'assistant', content: "Sorry, I'm having trouble connecting to my brain right now." };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
            {/* Toggle Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-transform transform hover:scale-110 flex items-center gap-2"
                >
                    <Bot size={24} />
                    <span className="font-semibold">Ask AI</span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-80 sm:w-96 h-[500px] flex flex-col border border-gray-200 dark:border-gray-700 transition-all duration-300">
                    {/* Header */}
                    <div className="bg-blue-600 text-white p-4 rounded-t-lg flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Bot size={20} />
                            <h3 className="font-bold">Course Assistant</h3>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="hover:text-gray-200">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
                        {messages.length === 0 && (
                            <div className="text-center text-gray-500 mt-10">
                                <p>Hello! I can answer questions about the course.</p>
                                <p className="text-sm mt-2">Try selecting text to ask specifically about it!</p>
                            </div>
                        )}
                        
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={clsx(
                                    "p-3 rounded-lg max-w-[85%] text-sm",
                                    msg.role === 'user'
                                        ? "bg-blue-600 text-white self-end ml-auto"
                                        : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 self-start mr-auto"
                                )}
                            >
                                {msg.content}
                            </div>
                        ))}
                        
                        {isLoading && (
                            <div className="flex items-center gap-1 text-gray-400 text-xs ml-2">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                        )}
                        <div ref={endOfMessagesRef} />
                    </div>

                    {/* Context Indicator */}
                    {selectedText && (
                        <div className="bg-yellow-100 dark:bg-yellow-900 px-4 py-2 text-xs text-yellow-800 dark:text-yellow-200 truncate border-t border-yellow-200">
                            Scanning: "{selectedText}"
                        </div>
                    )}

                    {/* Input Area */}
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-b-lg flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type a question..."
                            className="flex-1 bg-gray-100 dark:bg-gray-700 border-none rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500 text-sm outline-none text-gray-900 dark:text-white"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || isLoading}
                            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-full p-2 transition-colors"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
