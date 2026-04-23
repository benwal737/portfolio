"use client";

import { Button } from "@/components/ui/button";
import { Send, CheckCircle } from "lucide-react";
import { useState, useEffect, FormEvent } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };

    const mailtoLink = `mailto:benlwalderman@gmail.com?subject=${encodeURIComponent(
      `${data.subject} - From ${data.name}`
    )}&body=${encodeURIComponent(
      `From: ${data.name} (${data.email})\n\nMessage:\n${data.message}`
    )}`;

    window.location.href = mailtoLink;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  if (submitted) {
    return (
      <div className="min-h-[calc(100vh-56px)] flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-16 h-16 border border-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="text-[28px] font-bold mb-3 tracking-[-0.03em]">
            Almost there!
          </h2>
          <p className="text-muted-foreground text-sm mb-6 leading-[1.7]">
            Your email client should have opened with the message ready to send.
            <br />
            If it didn&apos;t open, you can reach me directly at{" "}
            <a
              href="mailto:benlwalderman@gmail.com"
              className="text-primary hover:underline"
            >
              benlwalderman@gmail.com
            </a>
          </p>
          <Button
            variant="outline"
            onClick={() => setSubmitted(false)}
            className="px-5 py-2 h-auto text-xs tracking-[0.05em] rounded-md"
          >
            Send another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-56px)]">
      <div
        className={`max-w-[1000px] mx-auto px-8 py-16 pb-24 transition-all duration-500 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          {/* Left Column */}
          <div>
            <div className="text-[11px] tracking-[0.18em] uppercase text-primary font-medium mb-3">
              Contact
            </div>
            <h1
              className="font-bold tracking-[-0.04em] leading-none mb-6"
              style={{ fontSize: "clamp(36px, 6vw, 72px)" }}
            >
              Let&apos;s talk.
            </h1>
            <p className="text-sm text-muted-foreground leading-[1.8] max-w-[360px] font-light">
              I&apos;m open to new opportunities, collaborations, and
              interesting conversations. Drop me a message and I&apos;ll get
              back to you.
            </p>

            {/* Contact Info */}
            <div className="mt-10 flex flex-col gap-4">
              <div>
                <div className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-0.5">
                  Email
                </div>
                <a
                  href="mailto:benlwalderman@gmail.com"
                  className="text-[13px] text-foreground hover:text-primary transition-colors"
                >
                  benlwalderman@gmail.com
                </a>
              </div>
              <div>
                <div className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-0.5">
                  GitHub
                </div>
                <a
                  href="https://github.com/benwal737"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-foreground hover:text-primary transition-colors"
                >
                  github.com/benwal737
                </a>
              </div>
              <div>
                <div className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-0.5">
                  LinkedIn
                </div>
                <a
                  href="https://linkedin.com/in/benwalderman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-foreground hover:text-primary transition-colors"
                >
                  linkedin.com/in/benwalderman
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground mb-1.5">
                  Name
                </label>
                <input
                  required
                  name="name"
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-[13px] font-mono bg-muted border border-border rounded-md text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground mb-1.5">
                  Email
                </label>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-3.5 py-2.5 text-[13px] font-mono bg-muted border border-border rounded-md text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground mb-1.5">
                Subject
              </label>
              <input
                required
                name="subject"
                placeholder="What's this about?"
                className="w-full px-3.5 py-2.5 text-[13px] font-mono bg-muted border border-border rounded-md text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground mb-1.5">
                Message
              </label>
              <textarea
                required
                name="message"
                rows={6}
                placeholder="Your message..."
                className="w-full px-3.5 py-2.5 text-[13px] font-mono bg-muted border border-border rounded-md text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary resize-y"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-5 py-2.5 h-auto text-xs tracking-[0.05em] rounded-md"
            >
              {isSubmitting ? (
                "Opening email client…"
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  Send message
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
