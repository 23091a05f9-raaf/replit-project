import { Mail, Phone, MapPin, User, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent!",
        description: "Raafiya will contact you shortly.",
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-foreground text-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to ride? Contact our sales representative for test rides, pricing, and availability.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info Card */}
          <div className="space-y-10">
            <div className="bg-card border border-border rounded-3xl p-8 shadow-xl shadow-black/5">
              <h3 className="font-display text-2xl font-bold mb-8 flex items-center gap-3">
                <User className="w-6 h-6 text-primary" />
                Sales Representative
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50">
                  <div className="bg-background p-3 rounded-full shadow-sm">
                    <User className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium mb-1">Contact Person</p>
                    <p className="text-xl font-bold">Raafiya</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50">
                  <div className="bg-background p-3 rounded-full shadow-sm">
                    <Phone className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium mb-1">Phone Number</p>
                    <p className="text-xl font-bold">9052785678</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50">
                  <div className="bg-background p-3 rounded-full shadow-sm">
                    <Mail className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium mb-1">Email Address</p>
                    <p className="text-xl font-bold text-primary">raaf@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-foreground text-background rounded-3xl p-8">
              <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" /> Opening Hours
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 7:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 6:00 PM</span></li>
                <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-background">
             <h2 className="font-display text-3xl font-bold mb-6">Send us a message</h2>
             <p className="text-muted-foreground mb-8">Fill out the form below and Raafiya will get back to you within 24 hours.</p>

             <form onSubmit={handleSubmit} className="space-y-6">
               <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-sm font-medium">First Name</label>
                   <input required className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="John" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-medium">Last Name</label>
                   <input required className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Doe" />
                 </div>
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-medium">Email</label>
                 <input type="email" required className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="john@example.com" />
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-medium">Message</label>
                 <textarea required rows={4} className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" placeholder="I'm interested in the electric model..." />
               </div>

               <button 
                 type="submit" 
                 disabled={isSubmitting}
                 className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 transition-all disabled:opacity-50"
               >
                 {isSubmitting ? "Sending..." : "Send Message"}
               </button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
}
