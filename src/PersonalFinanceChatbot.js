import React, { useState } from 'react';
import { Send, DollarSign, TrendingUp, Calculator, PiggyBank, FileText, Lightbulb, User, Bot } from 'lucide-react';
import './index';

const PersonalFinanceChatbot = () => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: "👋 Hello! I'm your Personal Finance Assistant. I can help you with savings strategies, tax optimization, investment advice, and financial planning. What would you like to explore today?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [activeCategory, setActiveCategory] = useState('general');
  const [isLoggedIn, setIsLoggedIn] = useState(false); // 🔑 login state
  const [loginData, setLoginData] = useState({ username: '', password: '' });

  // Dummy credentials
  const validUser = { username: "user", password: "1234" };

  const quickActions = [
    { id: 'savings', icon: PiggyBank, label: 'Savings Tips', color: 'green' },
    { id: 'investments', icon: TrendingUp, label: 'Investment Advice', color: 'blue' },
    { id: 'taxes', icon: FileText, label: 'Tax Planning', color: 'purple' },
    { id: 'calculator', icon: Calculator, label: 'Financial Calculators', color: 'orange' }
  ];

  const getFinancialResponse = (message, category) => {
    const lowerMessage = message.toLowerCase();
    // ... your same financial responses logic (unchanged) ...
    if (lowerMessage.includes('save') || category === 'savings') {
      return "💰 **Smart Savings Strategies:** Automate transfers, use high-yield accounts, and apply the 50/30/20 rule!";
    }
    return "💡 I can help you with savings, investments, taxes, budgeting, or debt. What would you like to focus on?";
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    const botResponse = {
      type: 'bot',
      content: getFinancialResponse(inputMessage, activeCategory),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage, botResponse]);
    setInputMessage('');
  };

  const handleQuickAction = (actionId) => {
    setActiveCategory(actionId);
    const responses = {
      savings: "Let me help you with savings strategies!",
      investments: "Let's talk about investments!",
      taxes: "Need help with tax planning?",
      calculator: "Which financial calculation would you like to do?"
    };
    setMessages(prev => [...prev, { type: 'bot', content: responses[actionId], timestamp: new Date() }]);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // 🔑 Login submit handler
  const handleLogin = (e) => {
    e.preventDefault();
    if (
      loginData.username === validUser.username &&
      loginData.password === validUser.password
    ) {
      setIsLoggedIn(true);
    } else {
      alert("❌ Invalid credentials! Try username: user, password: 1234");
    }
  };

  // If not logged in, show login form
  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <h2>🔑 Login to Finance Assistant</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input
            type="text"
            placeholder="Username"
            value={loginData.username}
            onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
          />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  // If logged in, show chatbot
  return (
    <div className="chatbot-container">
      {/* Header */}
      <div className="chatbot-header">
        <div className="header-title">
          <DollarSign className="icon-large" />
          <div>
            <h1>Personal Finance Assistant</h1>
            <p>Intelligent guidance for your financial journey</p>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="quick-actions">
          {quickActions.map(action => (
            <button
              key={action.id}
              onClick={() => handleQuickAction(action.id)}
              className={`quick-action ${action.color}`}
            >
              <action.icon className="icon-small" />
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="chat-window">
        {messages.map((message, index) => (
          <div key={index} className={`message-row ${message.type}`}>
            <div className="avatar">
              {message.type === 'user' ? <User className="icon-small" /> : <Bot className="icon-small" />}
            </div>
            <div className={`message-bubble ${message.type}`}>
              <div className="message-text">{message.content}</div>
              <div className="timestamp">
                {message.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="input-area">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about savings, investments, taxes, or any financial question..."
        />
        <button onClick={handleSendMessage} disabled={!inputMessage.trim()} className="send-btn">
          <Send className="icon-small" />
        </button>
      </div>

      {/* Sample Questions */}
      <div className="sample-questions">
        {[
          "How much should I save for retirement?",
          "Best investment strategy for beginners?",
          "Tax deductions I might be missing?",
          "How to pay off credit card debt?"
        ].map((question, index) => (
          <button
            key={index}
            onClick={() => setInputMessage(question)}
            className="sample-btn"
          >
            {question}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="chatbot-footer">
        <Lightbulb className="icon-tiny" />
        This is educational guidance only. Consult professionals for personalized advice.
      </div>
    </div>
  );
};

export default PersonalFinanceChatbot;
