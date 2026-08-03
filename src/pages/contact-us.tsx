import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: Mail, label: "Email", value: "support@canteenhub.in" },
  { icon: Phone, label: "Phone", value: "+91 80 4567 8901" },
  { icon: MapPin, label: "Address", value: "CDAC Campus, Electronic City, Bengaluru" },
  { icon: Clock, label: "Support Hours", value: "Mon–Sat, 8:00 AM – 8:00 PM" },
];

export function ContactUs() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    toast({ title: "Message sent", description: "Our support team will get back to you soon." });
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:py-12">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">Contact Us</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Have a question or need help? Reach out — we're happy to assist.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-6">
          <div className="md:col-span-2 space-y-4">
            {contactInfo.map((info) => (
              <div key={info.label} className="rounded-2xl border bg-card shadow-sm p-4 flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <info.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{info.label}</p>
                  <p className="text-sm font-medium">{info.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-3">
            <div className="rounded-2xl border bg-card shadow-sm p-5 sm:p-6">
              {submitted ? (
                <div className="flex flex-col items-center text-center py-10 gap-3">
                  <CheckCircle2 className="h-10 w-10 text-brand-green" />
                  <h2 className="font-display font-semibold text-lg">Thanks for reaching out!</h2>
                  <p className="text-sm text-muted-foreground">
                    We've received your message and will respond within 24 hours.
                  </p>
                  <Button variant="outline" className="mt-2" onClick={() => setSubmitted(false)} data-testid="button-send-another">
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        data-testid="input-contact-name"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        data-testid="input-contact-email"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="What's this about?"
                      data-testid="input-contact-subject"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us more..."
                      data-testid="textarea-contact-message"
                    />
                  </div>
                  <Button type="submit" className="w-full sm:w-auto gap-2" data-testid="button-contact-submit">
                    <Send className="h-4 w-4" /> Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
