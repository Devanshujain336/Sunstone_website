import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MessageSquare, Mic, Send, Bot, User, Sparkles, Heart, Activity, CheckCircle2 
} from "lucide-react";

export const WhatsAppAssistant = () => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Namaste! I am your Sunstone WhatsApp AI Health Assistant. Ask me anything about Mum's heart rate, weekly health patterns, or dietary recommendations.",
      time: "11:45 AM",
    },
  ]);
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: "user", text: query, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulate AI response based on query
    setTimeout(() => {
      let reply = "Based on Mum's latest pendant telemetry: Heart Rate is stable at 78 bpm (HW-827 sensor) and no fall spikes recorded on the ADXL345 accelerometer.";
      
      const q = query.toLowerCase();
      if (q.includes("heart") || q.includes("pulse") || q.includes("bpm")) {
        reply = "❤️ **Heart Rate Analysis**: Today's average is 76 bpm (Normal range). Resting heart rate during sleep was 68 bpm. No abnormal tachycardia detected.";
      } else if (q.includes("fall") || q.includes("motion") || q.includes("movement")) {
        reply = "🏃 **Activity & Fall Status**: ADXL345 motion sensors report normal gait and zero sudden acceleration impacts today. Mum completed 3,200 steps.";
      } else if (q.includes("diet") || q.includes("food") || q.includes("eat") || q.includes("nutrition")) {
        reply = "🥗 **Personalized Dietary Tip**: Given her mild hypertension, recommend low-sodium meals today. Include potassium-rich foods like bananas, spinach, and coconut water.";
      } else if (q.includes("weekly") || q.includes("summary") || q.includes("report")) {
        reply = "📊 **Weekly Health Summary**: 98% vital stability score this week! 0 emergency button presses. Battery levels stayed above 85%.";
      }

      const botMsg = { sender: "bot", text: reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setMessages((prev) => [...prev, botMsg]);
    }, 800);
  };

  const handleVoiceSim = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      handleSend("What is Mum's heart rate pattern today and any dietary advice?");
    }, 2000);
  };

  return (
    <Card className="glass-card p-6 border-2 border-emerald-500/30 shadow-xl max-w-2xl mx-auto my-8">
      <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xl shadow-md">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-lg">Sunstone WhatsApp AI Bot</h3>
              <Badge className="bg-emerald-600 text-white text-xs">Zero-App AI</Badge>
            </div>
            <p className="text-xs text-muted-foreground">Continuous Learning Health Assistant · Multilingual Voice Support</p>
          </div>
        </div>

        <Badge variant="outline" className="text-emerald-600 border-emerald-600/30 bg-emerald-50 text-xs">
          Online 24/7
        </Badge>
      </div>

      {/* Suggested Quick Prompts */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button 
          onClick={() => handleSend("What is Mum's heart rate right now?")}
          className="text-xs bg-muted/60 hover:bg-muted px-3 py-1.5 rounded-full border text-muted-foreground hover:text-foreground transition-all"
        >
          ❤️ Check Heart Rate
        </button>
        <button 
          onClick={() => handleSend("Did the ADXL345 sensor detect any falls today?")}
          className="text-xs bg-muted/60 hover:bg-muted px-3 py-1.5 rounded-full border text-muted-foreground hover:text-foreground transition-all"
        >
          🏃 Fall Sensor Status
        </button>
        <button 
          onClick={() => handleSend("Give me weekly health patterns and dietary recommendations.")}
          className="text-xs bg-muted/60 hover:bg-muted px-3 py-1.5 rounded-full border text-muted-foreground hover:text-foreground transition-all"
        >
          🥗 Weekly Diet & Health Tips
        </button>
      </div>

      {/* Chat Messages */}
      <div className="h-64 overflow-y-auto space-y-3 p-3 bg-emerald-950/5 rounded-xl border border-emerald-500/10 mb-4">
        {messages.map((m, idx) => (
          <div 
            key={idx} 
            className={`flex items-start gap-2 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {m.sender === "bot" && (
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs shrink-0 mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}
            <div 
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                m.sender === "user" 
                  ? "bg-primary text-primary-foreground rounded-tr-none" 
                  : "bg-white border text-foreground rounded-tl-none"
              }`}
            >
              <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
              <span className="text-[10px] opacity-70 block text-right mt-1">{m.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Input bar */}
      <div className="flex gap-2">
        <Button 
          variant={isRecording ? "destructive" : "outline"}
          size="icon"
          onClick={handleVoiceSim}
          title="Multilingual Voice Command"
          className={isRecording ? "animate-pulse" : ""}
        >
          <Mic className="w-4 h-4" />
        </Button>
        <input 
          type="text" 
          placeholder={isRecording ? "Listening to voice input..." : "Ask WhatsApp AI bot about health metrics..."}
          className="flex-1 px-4 py-2 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-primary"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1" onClick={() => handleSend()}>
          <Send className="w-4 h-4" />
          Send
        </Button>
      </div>
    </Card>
  );
};
