import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrders } from "@/context/OrdersContext";
import { vendors } from "@/data/vendors";

type ChatMessage = {
  id: string;
  from: "bot" | "user";
  text: string;
};

const quickReplies = [
  "Where's my order?",
  "What's on the menu today?",
  "Delivery time?",
  "Talk to support",
];

function getBotReply(input: string, lastOrderStatus?: string, lastOrderToken?: string): string {
  const q = input.toLowerCase();

  if (q.includes("order") && (q.includes("where") || q.includes("status") || q.includes("track"))) {
    if (lastOrderStatus) {
      return `Your latest order (token ${lastOrderToken}) is currently "${lastOrderStatus}". You can see live updates on the Track Order page under My Orders.`;
    }
    return "I don't see any active orders for you yet. Once you place one, you can track it live from the Orders page!";
  }

  if (q.includes("menu") || q.includes("dish") || q.includes("food")) {
    const names = vendors.map((v) => v.name).join(", ");
    return `We've got ${vendors.length} canteens live today: ${names}. Head to "All Dishes" or "Restaurants" in the menu to browse everything.`;
  }

  if (q.includes("time") || q.includes("how long") || q.includes("delivery")) {
    return "Most canteens prepare orders in 6–15 minutes. You'll get a live status update and a token number once it's ready for pickup.";
  }

  if (q.includes("cancel")) {
    return "To cancel an order, please visit the counter directly — since orders are prepared fresh, we currently can't cancel them once placed.";
  }

  if (q.includes("payment") || q.includes("pay") || q.includes("upi") || q.includes("cash")) {
    return "You can pay at the counter with cash/UPI, or choose UPI/Card at checkout to simulate an online payment.";
  }

  if (q.includes("support") || q.includes("human") || q.includes("agent")) {
    return "Our student support desk is at the Admin block, or email support@canteenhub.cdac.in. I'm also happy to help with anything about menus, orders, or delivery right here!";
  }

  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return "Hey there! 👋 I'm CanteenBot. I can help you find dishes, check your order status, or answer questions about delivery. What do you need?";
  }

  if (q.includes("thank")) {
    return "You're welcome! Enjoy your meal 🍽️";
  }

  return "I'm still learning! I can help with order status, menu recommendations, delivery times, and payments. Try asking me one of those, or use the quick replies below.";
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { orders } = useOrders();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      from: "bot",
      text: "Hi! I'm CanteenBot 🍜 Ask me about your order, today's menu, or delivery times.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, from: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const lastOrder = orders[0];
      const reply = getBotReply(text, lastOrder?.status, lastOrder?.token);
      setMessages((prev) => [...prev, { id: `b-${Date.now()}`, from: "bot", text: reply }]);
    }, 500);
  }

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-[60] h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-xl flex items-center justify-center"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        data-testid="button-chat-toggle"
        aria-label="Open support chat"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-5 z-[60] w-[calc(100vw-2.5rem)] max-w-sm h-[28rem] rounded-2xl border bg-card shadow-2xl flex flex-col overflow-hidden"
            data-testid="panel-chat"
          >
            {/* Header */}
            <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center gap-2.5 shrink-0">
              <div className="h-8 w-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="font-display font-semibold text-sm leading-tight">CanteenBot</p>
                <p className="text-[11px] text-primary-foreground/80 leading-tight">Usually replies instantly</p>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                      m.from === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-muted text-foreground rounded-bl-sm"
                    }`}
                    data-testid={`message-${m.from}`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick replies */}
            <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto scrollbar-hide shrink-0">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="whitespace-nowrap text-xs px-2.5 py-1.5 rounded-full border bg-card hover:border-primary/50 hover:text-primary transition-colors shrink-0"
                  data-testid={`button-quickreply-${q.replace(/\s/g, "-").toLowerCase()}`}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t px-3 py-2.5 shrink-0"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                data-testid="input-chat-message"
              />
              <Button type="submit" size="icon" className="h-8 w-8 shrink-0" data-testid="button-chat-send">
                <Send className="h-3.5 w-3.5" />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
