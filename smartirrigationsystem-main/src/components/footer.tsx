import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Mail, ExternalLink, Phone, Globe, Cloud, Leaf, Send, MapPin } from "lucide-react";
import emailjs from '@emailjs/browser';
import { useState } from 'react';
const quickLinks = [{
  title: "Our Email",
  url: "mailto:officialsmartirrigationsystem@gmail.com",
  icon: Mail,
  description: "Direct support contact"
}, {
  title: "Agriculture Portal",
  url: "https://agricoop.gov.in/",
  icon: Globe,
  description: "Government of India"
}, {
  title: "IMD Weather",
  url: "https://mausam.imd.gov.in/",
  icon: Cloud,
  description: "Weather forecasts"
}, {
  title: "Kisan Call Center",
  url: "tel:1800-180-1551",
  icon: Phone,
  description: "Farmer helpline"
}];
export function Footer() {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill all fields",
        description: "Name, email, and message are required.",
        variant: "destructive"
      });
      return;
    }
    setIsSubmitting(true);
    try {
      await emailjs.send('service_6f8m3lh',
      // service_id
      'template_2yhyc7t',
      // template_id
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        subject: 'AgroSmart Support Request'
      }, 'vnV1dswFjzxUGiECe' // public_key
      );
      toast({
        title: "Message sent successfully!",
        description: "Our support team will contact you soon."
      });
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: "Failed to send message",
        description: "Please try again or contact us directly via email.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return <footer className="py-16 px-6 bg-gradient-to-t from-muted/50 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Quick Links */}
          <GlassCard>
            <GlassCardHeader>
              <GlassCardTitle className="flex items-center gap-2">
                <ExternalLink className="h-5 w-5 text-primary" />
                Quick Links
              </GlassCardTitle>
            </GlassCardHeader>
            <GlassCardContent className="space-y-3">
              {quickLinks.map((link, index) => <a key={index} href={link.url} target={link.url.startsWith('http') ? '_blank' : '_self'} rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined} className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group">
                  <link.icon className="h-5 w-5 text-secondary group-hover:text-primary transition-colors" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{link.title}</p>
                    <p className="text-xs text-muted-foreground">{link.description}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>)}
            </GlassCardContent>
          </GlassCard>

          {/* Support Team */}
          <GlassCard>
            <GlassCardHeader>
              <GlassCardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-secondary" />
                Support Team
              </GlassCardTitle>
            </GlassCardHeader>
            <GlassCardContent className="space-y-4">
              <div className="space-y-3">
                <div className="p-4 bg-secondary/10 rounded-lg">
                  <p className="text-sm font-medium text-secondary mb-2">
                    Need help with your irrigation system?
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Email us at{" "}
                    <a href="mailto:officialsmartirrigationsystem@gmail.com" className="text-secondary hover:underline font-medium">
                      officialsmartirrigationsystem@gmail.com
                    </a>
                    {" "}and our support team will resolve your issue.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Quick Contact Form</h4>
                  <form onSubmit={handleSubmit} className="space-y-2">
                    <Input placeholder="Your Name" className="text-sm" value={formData.name} onChange={e => setFormData(prev => ({
                    ...prev,
                    name: e.target.value
                  }))} required />
                    <Input placeholder="Your Email" type="email" className="text-sm" value={formData.email} onChange={e => setFormData(prev => ({
                    ...prev,
                    email: e.target.value
                  }))} required />
                    <Textarea placeholder="Describe your issue..." rows={3} className="text-sm resize-none" value={formData.message} onChange={e => setFormData(prev => ({
                    ...prev,
                    message: e.target.value
                  }))} required />
                    <Button size="sm" className="w-full" type="submit" disabled={isSubmitting}>
                      <Send className="h-4 w-4 mr-2" />
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </div>
              </div>
            </GlassCardContent>
          </GlassCard>

          {/* Company Info */}
          <GlassCard>
            <GlassCardHeader>
              <GlassCardTitle className="flex items-center gap-2">
                <Leaf className="h-5 w-5 text-primary" />
                Hydro Harvesters
              </GlassCardTitle>
            </GlassCardHeader>
            <GlassCardContent className="space-y-4">
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Empowering Indian farmers with smart irrigation technology for sustainable agriculture in hilly regions.
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-secondary" />
                    <span>Modasa, Gujarat</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-secondary" />
                    <a href="mailto:officialsmartirrigationsystem@gmail.com" className="text-secondary hover:underline">
                      Official Support Email
                    </a>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <p className="text-xs font-medium text-primary">Our Mission</p>
                  <p className="text-xs text-muted-foreground">
                    "Smart Water. Smart Crops. Smart Farmers." - Building sustainable farming solutions for the future.
                  </p>
                </div>
              </div>
            </GlassCardContent>
          </GlassCard>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-primary" />
              <span className="font-semibold">AgroSmart</span>
              <span className="text-sm text-muted-foreground">by Hydro Harvesters</span>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              © 2024 Hydro Harvesters. Smart Irrigation for Sustainable Agriculture.
            </p>
          </div>
        </div>
      </div>
    </footer>;
}