"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-secondary uppercase tracking-widest">Get In Touch</h2>
              <h3 className="text-4xl md:text-5xl font-bold">Let’s Work Together</h3>
              <p className="text-primary-foreground/80 text-lg max-w-md">
                Ready to elevate your brand? Send us a message and let's create something extraordinary.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="mailto:contact@editingdesk.com"
                className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10"
              >
                <div className="p-3 bg-secondary rounded-full text-white">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/60">Email Us</p>
                  <p className="font-semibold">contact@editingdesk.com</p>
                </div>
              </a>

              <a
                href="#"
                className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10"
              >
                <div className="p-3 bg-green-500 rounded-full text-white">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/60">WhatsApp</p>
                  <p className="font-semibold">+974 1234 5678</p>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white text-foreground p-8 rounded-2xl shadow-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <Input id="name" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                <Input id="subject" placeholder="Project Inquiry" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <Textarea id="message" placeholder="Tell us about your project..." className="min-h-[150px]" />
              </div>

              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
