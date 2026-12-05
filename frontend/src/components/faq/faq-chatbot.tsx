import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Bot, User, Sparkles, ChevronRight, Mail, Phone } from 'lucide-react';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
}

const FAQ_DATA: { question: string; answer: string }[] = [
  {
    question: 'What is the Dosha Quiz and how does it work?',
    answer:
      'The Dosha Quiz is an interactive Ayurvedic constitutional analysis tool built into AyurSamhita. It evaluates your physical, mental, and emotional traits through a series of guided questions and calculates your unique Vata, Pitta, and Kapha distribution. Based on your results, the system generates personalized dietary recommendations, lifestyle tips, and herbal remedy suggestions tailored to your body type. You can take the quiz from your Patient Dashboard after logging in.',
  },
  {
    question: 'How do I book an appointment with a doctor?',
    answer:
      'To book an appointment, navigate to the "Doctors" page from the top navigation bar. Browse through our list of verified practitioners — you can view each doctor\'s specialization, experience, available days, consultation fee, and time slots. Once you select a doctor, click "Book Appointment" and follow the step-by-step process: choose between Video or In-Person consultation, pick an available date and time slot, enter your symptoms or reason for visit, and complete the checkout. After payment, your appointment will appear in your Dashboard with a meeting link for video consultations.',
  },
  {
    question: 'What is the Doctor Collaboration feature?',
    answer:
      'The Doctor Collaboration feature is a unique peer-to-peer consultation module that allows your primary doctor to invite other specialist doctors to review your case. When a doctor feels a second opinion or cross-practice expertise is needed (e.g., combining Ayurvedic and Allopathic approaches), they can search for and add a collaborating doctor directly from their dashboard. The collaborating doctor will then have secure, read-only access to your medical history, current medications, and appointment details under a dedicated "Collaborating Cases" tab — ensuring coordinated, integrative treatment planning.',
  },
  {
    question: 'How does the Herb & Medicine Browser work?',
    answer:
      'The Herb & Medicine Browser is a searchable, cross-indexed catalog available under the "Herbs" tab. It maps diseases and health conditions to both traditional Ayurvedic herbal remedies and their modern Allopathic equivalents. For each entry you can explore: the herb or medicine name, its therapeutic uses, known side effects, dosage guidelines, and the disease it targets. You can also save your favorite herbs to your profile for quick reference during consultations. This feature is designed to educate patients and support informed discussions with practitioners.',
  },
  {
    question: 'How are video consultations conducted?',
    answer:
      'Video consultations on AyurSamhita are powered by Jitsi Meet, an encrypted, browser-native WebRTC video conferencing solution — no additional software installation is required. When your appointment time arrives, simply go to your Dashboard, find the appointment card, and click the "Join Meeting" button. This opens a secure video room that both you and your doctor can access using the same unique meeting link. The link is generated automatically when the appointment is booked and is stored securely in our database. Video calls support real-time audio/video, screen sharing, and chat.',
  },
  {
    question: 'Is my payment and personal data secure?',
    answer:
      'Yes, security is a core design principle of AyurSamhita. The platform uses HTTP-only cookie-based authentication and bcrypt password hashing to protect your credentials. All API endpoints are guarded by Role-Based Access Control (RBAC), meaning patients can only access patient routes and doctors can only access doctor routes. Your medical history and appointment data are stored in a secure MongoDB database with strict validation schemas. The payment checkout currently operates in a simulated (mock) mode for demonstration purposes, but the architecture is designed to integrate with production payment gateways like Razorpay with full encryption and PCI-DSS compliance.',
  },
];

export const FaqChatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      sender: 'bot',
      text: "Hello! I'm the AyurSamhita assistant. I can help answer your questions about our platform. Choose a question below or type a keyword to search.",
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  let nextId = useRef(1);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const simulateTypingAndReply = (answer: string, userQuestion: string) => {
    // Add user message
    const userMsg: ChatMessage = {
      id: nextId.current++,
      sender: 'user',
      text: userQuestion,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate typing delay proportional to answer length (min 800ms, max 2000ms)
    const delay = Math.min(2000, Math.max(800, answer.length * 2));
    setTimeout(() => {
      const botMsg: ChatMessage = {
        id: nextId.current++,
        sender: 'bot',
        text: answer,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, delay);
  };

  const handleQuestionClick = (faq: (typeof FAQ_DATA)[0]) => {
    simulateTypingAndReply(faq.answer, faq.question);
    setSearchQuery('');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;

    // Try to find a matching FAQ by keyword
    const match = FAQ_DATA.find(
      faq =>
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q)
    );

    if (match) {
      simulateTypingAndReply(match.answer, searchQuery.trim());
    } else {
      const userMsg: ChatMessage = {
        id: nextId.current++,
        sender: 'user',
        text: searchQuery.trim(),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, userMsg]);
      setIsTyping(true);
      setTimeout(() => {
        const botMsg: ChatMessage = {
          id: nextId.current++,
          sender: 'bot',
          text: "I'm sorry, I don't have an answer for that specific question yet. Please try selecting one of the suggested questions below, or contact our support team for further assistance.",
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, botMsg]);
        setIsTyping(false);
      }, 1000);
    }
    setSearchQuery('');
  };

  // Filter suggested questions: hide ones already asked
  const askedQuestions = messages
    .filter(m => m.sender === 'user')
    .map(m => m.text);
  const suggestedQuestions = FAQ_DATA.filter(
    faq => !askedQuestions.includes(faq.question)
  );

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 64px)',
        background: '#0b1d3a',
        fontFamily: "'DM Sans',sans-serif",
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px 24px 24px',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
        @keyframes fadeInUp { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
        @keyframes pulse { 0%,100% { opacity:0.4 } 50% { opacity:1 } }
        @keyframes slideIn { from { opacity:0; transform:translateX(-12px) } to { opacity:1; transform:translateX(0) } }
        .faq-question-btn:hover {
          background: rgba(96,165,250,0.12) !important;
          border-color: rgba(96,165,250,0.4) !important;
          transform: translateX(4px);
        }
        .faq-send-btn:hover:not(:disabled) {
          background: linear-gradient(135deg,#2563eb,#3b82f6) !important;
          transform: scale(1.05);
        }
        .faq-input:focus {
          border-color: rgba(96,165,250,0.5) !important;
          box-shadow: 0 0 0 3px rgba(96,165,250,0.1);
        }
      `}</style>

      {/* Page Header */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 32,
          animation: 'fadeInUp 0.5s ease both',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(96,165,250,0.08)',
            border: '1px solid rgba(96,165,250,0.2)',
            borderRadius: 50,
            padding: '8px 20px',
            marginBottom: 16,
          }}
        >
          <MessageCircle size={16} color="#60a5fa" />
          <span
            style={{
              fontFamily: "'Syne',sans-serif",
              fontWeight: 700,
              fontSize: 12,
              color: '#93c5fd',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Help & Support
          </span>
        </div>
        <h1
          style={{
            fontFamily: "'Syne',sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 40px)',
            color: '#eff6ff',
            margin: '0 0 8px',
          }}
        >
          Frequently Asked{' '}
          <em style={{ color: '#60a5fa', fontStyle: 'italic' }}>Questions</em>
        </h1>
        <p
          style={{
            color: 'rgba(191,219,254,0.55)',
            fontSize: 15,
            margin: 0,
            maxWidth: 480,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Ask our virtual assistant anything about AyurSamhita
        </p>
      </div>

      {/* Chat Container */}
      <div
        style={{
          width: '100%',
          maxWidth: 720,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(96,165,250,0.15)',
          borderRadius: 24,
          overflow: 'hidden',
          animation: 'fadeInUp 0.6s ease 0.1s both',
        }}
      >
        {/* Chat Header */}
        <div
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid rgba(96,165,250,0.12)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'rgba(5,16,43,0.6)',
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'linear-gradient(135deg,#2563eb,#3b82f6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Bot size={20} color="#fff" />
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Syne',sans-serif",
                fontWeight: 700,
                fontSize: 15,
                color: '#eff6ff',
              }}
            >
              AyurSamhita Assistant
            </div>
            <div
              style={{
                fontSize: 12,
                color: 'rgba(191,219,254,0.5)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#34d399',
                  display: 'inline-block',
                }}
              />
              Always online
            </div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <Sparkles size={18} color="rgba(191,219,254,0.3)" />
          </div>
        </div>

        {/* Messages Area */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '24px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            minHeight: 320,
            maxHeight: 'calc(100vh - 400px)',
          }}
        >
          {messages.map((msg, index) => (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                gap: 10,
                animation: 'fadeInUp 0.35s ease both',
                animationDelay: `${index * 0.05}s`,
              }}
            >
              {/* Bot avatar */}
              {msg.sender === 'bot' && (
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg,#1e40af,#3b82f6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: 4,
                  }}
                >
                  <Bot size={16} color="#fff" />
                </div>
              )}

              {/* Message bubble */}
              <div
                style={{
                  maxWidth: '78%',
                  padding: '14px 18px',
                  borderRadius:
                    msg.sender === 'user'
                      ? '20px 20px 6px 20px'
                      : '20px 20px 20px 6px',
                  background:
                    msg.sender === 'user'
                      ? 'linear-gradient(135deg,#2563eb,#3b82f6)'
                      : 'rgba(255,255,255,0.06)',
                  border:
                    msg.sender === 'bot'
                      ? '1px solid rgba(96,165,250,0.15)'
                      : 'none',
                  color: msg.sender === 'user' ? '#fff' : '#bfdbfe',
                  fontSize: 14,
                  lineHeight: 1.65,
                }}
              >
                {msg.text}
              </div>

              {/* User avatar */}
              {msg.sender === 'user' && (
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: 'rgba(96,165,250,0.2)',
                    border: '1px solid rgba(96,165,250,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: 4,
                  }}
                >
                  <User size={14} color="#93c5fd" />
                </div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div style={{ display: 'flex', gap: 10, animation: 'fadeInUp 0.3s ease both' }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg,#1e40af,#3b82f6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: 4,
                }}
              >
                <Bot size={16} color="#fff" />
              </div>
              <div
                style={{
                  padding: '14px 22px',
                  borderRadius: '20px 20px 20px 6px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(96,165,250,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                {[0, 1, 2].map(i => (
                  <span
                    key={i}
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: '#60a5fa',
                      display: 'inline-block',
                      animation: 'pulse 1.2s ease-in-out infinite',
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggested Questions */}
        {suggestedQuestions.length > 0 && (
          <div
            style={{
              padding: '12px 20px 8px',
              borderTop: '1px solid rgba(96,165,250,0.1)',
              background: 'rgba(5,16,43,0.3)',
            }}
          >
            <div
              style={{
                fontFamily: "'Syne',sans-serif",
                fontWeight: 700,
                fontSize: 11,
                color: 'rgba(191,219,254,0.4)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 10,
              }}
            >
              Suggested Questions
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                maxHeight: 180,
                overflowY: 'auto',
              }}
            >
              {suggestedQuestions.map((faq, i) => (
                <button
                  key={i}
                  className="faq-question-btn"
                  onClick={() => handleQuestionClick(faq)}
                  disabled={isTyping}
                  style={{
                    background: 'rgba(96,165,250,0.06)',
                    border: '1px solid rgba(96,165,250,0.18)',
                    borderRadius: 14,
                    padding: '11px 16px',
                    color: '#93c5fd',
                    fontSize: 13,
                    fontWeight: 500,
                    textAlign: 'left',
                    cursor: isTyping ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontFamily: "'DM Sans',sans-serif",
                    opacity: isTyping ? 0.5 : 1,
                  }}
                >
                  <ChevronRight
                    size={14}
                    style={{ flexShrink: 0, color: '#60a5fa' }}
                  />
                  <span style={{ flex: 1 }}>{faq.question}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Bar */}
        <form
          onSubmit={handleSearchSubmit}
          style={{
            padding: '14px 20px',
            borderTop: '1px solid rgba(96,165,250,0.12)',
            background: 'rgba(5,16,43,0.5)',
            display: 'flex',
            gap: 10,
            alignItems: 'center',
          }}
        >
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Type a keyword to search..."
            disabled={isTyping}
            className="faq-input"
            style={{
              flex: 1,
              padding: '12px 16px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(96,165,250,0.2)',
              borderRadius: 50,
              color: '#eff6ff',
              fontSize: 14,
              fontFamily: "'DM Sans',sans-serif",
              outline: 'none',
              transition: 'all 0.2s',
              boxSizing: 'border-box' as const,
            }}
          />
          <button
            type="submit"
            disabled={isTyping || !searchQuery.trim()}
            className="faq-send-btn"
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background:
                searchQuery.trim() && !isTyping
                  ? 'linear-gradient(135deg,#1e40af,#2563eb)'
                  : 'rgba(96,165,250,0.1)',
              border: 'none',
              cursor:
                isTyping || !searchQuery.trim() ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
              flexShrink: 0,
            }}
          >
            <Send
              size={17}
              color={
                searchQuery.trim() && !isTyping
                  ? '#fff'
                  : 'rgba(191,219,254,0.3)'
              }
            />
          </button>
        </form>
      </div>

      {/* Contact Us Section */}
      <div
        style={{
          width: '100%',
          maxWidth: 720,
          marginTop: 32,
          padding: '28px 32px',
          background: 'rgba(255,255,255,0.02)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(96,165,250,0.1)',
          borderRadius: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          animation: 'fadeInUp 0.7s ease 0.2s both',
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: "'Syne',sans-serif",
              fontWeight: 700,
              fontSize: 18,
              color: '#eff6ff',
              margin: '0 0 6px',
            }}
          >
            Still have questions?
          </h3>
          <p
            style={{
              color: 'rgba(191,219,254,0.5)',
              fontSize: 13,
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            Type your inquiry or feedback below, then click "Email Support" to send it directly to itsharshhh6@gmail.com, or dial our direct number below.
          </p>
        </div>

        {/* Dynamic Email Body Textarea */}
        <div style={{ width: '100%' }}>
          <textarea
            value={emailBody}
            onChange={e => setEmailBody(e.target.value)}
            placeholder="Type your email body here... (e.g. Hi Team, I wanted to ask about...)"
            style={{
              width: '100%',
              height: 90,
              padding: '12px 16px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(96,165,250,0.18)',
              borderRadius: 12,
              color: '#eff6ff',
              fontSize: 13,
              fontFamily: "'DM Sans',sans-serif",
              outline: 'none',
              resize: 'none',
              transition: 'all 0.2s',
              boxSizing: 'border-box' as const,
            }}
            onFocus={e => {
              e.currentTarget.style.borderColor = 'rgba(96,165,250,0.45)';
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(96,165,250,0.08)';
            }}
            onBlur={e => {
              e.currentTarget.style.borderColor = 'rgba(96,165,250,0.18)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Email button */}
          <a
            href={`mailto:itsharshhh6@gmail.com?subject=AyurSamhita%20Inquiry%20%26%20Support&body=${encodeURIComponent(
              emailBody || 'Dear AyurSamhita Support Team,\n\n[Write your query here]'
            )}`}
            style={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 20px',
              borderRadius: 14,
              background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
              color: '#fff',
              fontSize: 13,
              fontWeight: 600,
              fontFamily: "'DM Sans',sans-serif",
              boxShadow: '0 4px 15px rgba(37,99,235,0.25)',
              transition: 'all 0.25s ease',
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(37,99,235,0.35)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(37,99,235,0.25)';
            }}
          >
            <Mail size={15} />
            <span>Email Support</span>
          </a>

          {/* Call button */}
          <a
            href="tel:+919589850604"
            style={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 20px',
              borderRadius: 14,
              background: 'rgba(52,211,153,0.08)',
              border: '1px solid rgba(52,211,153,0.3)',
              color: '#34d399',
              fontSize: 13,
              fontWeight: 600,
              fontFamily: "'DM Sans',sans-serif",
              transition: 'all 0.25s ease',
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.background = 'rgba(52,211,153,0.12)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.background = 'rgba(52,211,153,0.08)';
            }}
          >
            <Phone size={15} />
            <span>Call +91 95898 50604</span>
          </a>
        </div>
      </div>
    </div>
  );
};
