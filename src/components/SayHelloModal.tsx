import React, { useState } from "react";
import { X, Send, Copy, Check } from "lucide-react";
import emailjs from "@emailjs/browser";

interface SayHelloModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SayHelloModal: React.FC<SayHelloModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const [emailInput, setEmailInput] = useState("");

  if (!isOpen) return null;

  const email = "ninjakedari@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    try {
      await emailjs.send(
        "service_n967b0e",
        "template_7h6ohu8",
        {
          from_email: emailInput,
          message: message,
        },
        "Kf2Zt3mKXBDBhvwft",
      );
      setSubmitted(true);

      setTimeout(() => {
        setSubmitted(false);
        setMessage("");
        setEmailInput("");
        onClose();
      }, 2000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Failed to send email.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/30 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#f8f5ed] border border-stone-300 rounded-lg p-6 md:p-8 max-w-md w-full shadow-2xl relative space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-stone-700 rounded-md transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <h3 className="text-2xl font-serif text-stone-900 font-normal">
            Say hello!
          </h3>
          <p className="text-xs text-stone-500 font-sans">
            I am always open to discussing research ideas, software projects, or
            coffee chats.
          </p>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <p className="font-serif text-lg text-stone-900">Message Sent!</p>
            <p className="text-xs text-stone-500">
              Thank you for reaching out. I will reply shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-sans">
            <div className="p-3 bg-stone-200/50 rounded border border-stone-300/60 flex items-center justify-between text-xs">
              <span className="text-stone-600 font-mono">{email}</span>
              <button
                type="button"
                onClick={handleCopy}
                className="text-stone-700 hover:text-blue-600 font-medium flex items-center gap-1 transition-colors"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                Your Email
              </label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                Message
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors resize-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-stone-500 hover:text-stone-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-stone-900 text-stone-50 hover:bg-stone-800 rounded transition-colors flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Note</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
