import React, { useState, useEffect, useRef } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm Prashanth's AI assistant. 👋\n\nI can help you learn more about:\n• My skills & experience\n• Projects I've built\n• Work history\n• How to contact me\n\nWhat would you like to know?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Function to get AI response based on user query
  const getAIResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();
    
    // About Me responses
    if (msg.includes('who are you') || msg.includes('about you') || msg.includes('introduce')) {
      return "I'm Prashanth BKM, a Java & Full-Stack Developer passionate about building scalable applications. I specialize in Spring Boot, React.js, and AI integrations. Currently seeking SDE roles! 🚀";
    }
    
    // Skills responses
    if (msg.includes('skill') || msg.includes('technologies') || msg.includes('tech stack')) {
      return "Prashanth's core skills include:\n\n• Backend: Java, Spring Boot, Node.js, REST APIs\n• Frontend: React.js, JavaScript, HTML/CSS\n• Databases: PostgreSQL, MySQL, MongoDB\n• DevOps: Docker, Git, CI/CD\n• AI/ML: Gemini AI, OpenAI, TensorFlow\n\nAnything specific you'd like to know about?";
    }
    
    // Experience responses
    if (msg.includes('experience') || msg.includes('work') || msg.includes('internship') || msg.includes('amossis')) {
      return "Prashanth recently completed a Full-Stack Developer Internship at Amossis Consultancy Services (Feb-May 2026). Key achievements:\n\n• Built analytics dashboard processing 6.2M+ records\n• Optimized data loading by 95% using server-side pagination\n• Integrated Google Gemini AI for conversational insights\n• Reduced 60s bottleneck to near-instant responses\n\nImpressive, right? 💪";
    }
    
    // Projects responses
    if (msg.includes('project') || msg.includes('built') || msg.includes('made')) {
      return "Prashanth has built several impressive projects:\n\n📊 Data Analytics Dashboard - 95% faster loads with AI insights\n✈️ TravelMate - AI-powered travel planning platform\n✅ TaskFlow - Full-stack task management\n🌤️ WeatherSphere - Real-time weather app\n🤖 Sarcasm Detection AI - NLP with 85% accuracy\n\nWhich project interests you most?";
    }
    
    // Specific project responses
    if (msg.includes('analytics') || msg.includes('dashboard')) {
      return "The Data Analytics Dashboard processes 6.2M+ records with:\n\n• Real-time KPI metrics & charts\n• AI-powered conversational chatbot (Gemini AI)\n• 95% load time reduction\n• Tech: Spring Boot, React, PostgreSQL, Docker\n\nLive demo available! Want the link? 🔗";
    }
    
    if (msg.includes('travel') || msg.includes('travelmate')) {
      return "TravelMate is a full-stack travel platform featuring:\n\n• Drag-and-drop itinerary builder\n• Interactive maps (Leaflet.js)\n• Real-time weather updates\n• OpenAI-powered recommendations\n• JWT authentication\n\nCheck the live demo to plan your next trip! ✈️";
    }
    
    if (msg.includes('task') || msg.includes('taskflow')) {
      return "TaskFlow is a comprehensive task management app:\n\n• JWT authentication\n• CRUD operations\n• Dashboard analytics\n• Responsive React components\n• Deployed on Vercel & Render\n\nPerfect for team productivity! ✅";
    }
    
    // Education responses
    if (msg.includes('education') || msg.includes('study') || msg.includes('college') || msg.includes('degree')) {
      return "Prashanth's education:\n\n🎓 B.E. in CSE - MVJ College of Engineering (2023-2026) - CGPA: 8.0\n📚 Diploma in CSE - TMAE Society Polytechnic (2020-2023) - CGPA: 8.17\n\nPlus certifications in DSA, Java, and Full-Stack Development!";
    }
    
    // Contact responses
    if (msg.includes('contact') || msg.includes('email') || msg.includes('reach') || msg.includes('hire')) {
      return "You can reach Prashanth at:\n\n📧 prashanthbkm09@gmail.com\n💼 linkedin.com/in/prashanth-b-k-m\n💻 github.com/Prashanthbkm\n\nHe's open to SDE, Java Backend, and Full-Stack roles! Click the 'Send a Message' button in the contact section to connect directly. 📬";
    }
    
    // Greeting responses
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return "Hey there! 👋 Great to chat with you! What would you like to know about Prashanth? I can tell you about his skills, projects, experience, or how to contact him. Ask me anything! 😊";
    }
    
    if (msg.includes('thanks') || msg.includes('thank you')) {
      return "You're very welcome! 🙏 Is there anything else you'd like to know about Prashanth or his work? I'm here to help! 😊";
    }
    
    // Default response
    return "Great question! 🤔 I can tell you about:\n\n• Prashanth's skills & tech stack\n• His projects and achievements\n• Work experience & internship\n• Education & certifications\n• How to contact/hire him\n\nWhat specific area interests you most? You can also type 'help' to see all options! 💡";
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMsg = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = getAIResponse(inputMessage);
      const botMsg = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #00d4ff, #7b5cff)',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 5px 20px rgba(0,212,255,0.4)',
          zIndex: 1000,
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulse 2s infinite'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'scale(1.1)';
          e.target.style.boxShadow = '0 8px 30px rgba(0,212,255,0.6)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'scale(1)';
          e.target.style.boxShadow = '0 5px 20px rgba(0,212,255,0.4)';
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          <path d="M8 10h.01"/>
          <path d="M12 10h.01"/>
          <path d="M16 10h.01"/>
        </svg>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '100px',
          right: '30px',
          width: '400px',
          height: '600px',
          background: 'var(--surface)',
          borderRadius: '16px',
          border: '1px solid var(--border)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(0,212,255,0.2)',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          backdropFilter: 'blur(10px)',
          animation: 'slideUp 0.3s ease'
        }}>
          {/* Header */}
          <div style={{
            padding: '16px 20px',
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--border)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#00ffb2',
                animation: 'pulse 2s infinite'
              }}></div>
              <span style={{ color: '#000', fontWeight: 700, fontSize: '0.9rem' }}>AI Assistant</span>
              <span style={{ color: 'rgba(0,0,0,0.6)', fontSize: '0.7rem' }}>• Online</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.2rem',
                color: '#000'
              }}
            >
              ✕
            </button>
          </div>

          {/* Messages Area */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  animation: 'fadeIn 0.3s ease'
                }}
              >
                <div style={{
                  maxWidth: '80%',
                  padding: '12px 14px',
                  borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  background: msg.sender === 'user' 
                    ? 'linear-gradient(135deg, var(--accent), var(--accent2))'
                    : 'rgba(255,255,255,0.05)',
                  color: msg.sender === 'user' ? '#000' : 'var(--text)',
                  border: msg.sender === 'bot' ? '1px solid var(--border)' : 'none'
                }}>
                  <div style={{
                    fontSize: '0.85rem',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {msg.text}
                  </div>
                  <div style={{
                    fontSize: '0.65rem',
                    marginTop: '6px',
                    opacity: 0.6,
                    textAlign: 'right'
                  }}>
                    {formatTime(msg.timestamp)}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '18px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  gap: '4px'
                }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    animation: 'typing 1.4s infinite'
                  }}></span>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    animation: 'typing 1.4s infinite 0.2s'
                  }}></span>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    animation: 'typing 1.4s infinite 0.4s'
                  }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div style={{
            padding: '16px',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            gap: '10px',
            background: 'rgba(4,6,8,0.9)'
          }}>
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about Prashanth..."
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                background: 'rgba(255,255,255,0.05)',
                color: 'var(--text)',
                fontSize: '0.85rem',
                outline: 'none',
                fontFamily: 'inherit'
              }}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                border: 'none',
                background: !inputMessage.trim() 
                  ? 'rgba(255,255,255,0.1)' 
                  : 'linear-gradient(135deg, var(--accent), var(--accent2))',
                color: !inputMessage.trim() ? 'var(--muted)' : '#000',
                cursor: !inputMessage.trim() ? 'not-allowed' : 'pointer',
                fontWeight: 600,
                transition: 'all 0.3s'
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes pulse {
            0%, 100% {
              box-shadow: 0 0 0 0 rgba(0,212,255,0.7);
            }
            50% {
              box-shadow: 0 0 0 10px rgba(0,212,255,0);
            }
          }
          
          @keyframes typing {
            0%, 60%, 100% {
              transform: translateY(0);
              opacity: 0.4;
            }
            30% {
              transform: translateY(-10px);
              opacity: 1;
            }
          }
          
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </>
  );
};

export default Chatbot;