import { Link } from "wouter";
import { ArrowRight, Zap, Trophy, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Image - Unsplash: Cinematic motorcycle shot */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558981285-6f0c94958bb6?q=80&w=2070&auto=format&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
                THE POWER OF <br />
                <span className="text-primary">DREAMS.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-lg">
                Discover the perfect fusion of performance, technology, and design. Whether electric or petrol, your journey begins here.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/bikes">
                  <button className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/30 flex items-center justify-center gap-2">
                    Explore Collection
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center">
                    Book Test Ride
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Zap,
                title: "Electric Innovation",
                desc: "Leading the charge with our new e:HEV hybrid and all-electric powertrains."
              },
              {
                icon: Trophy,
                title: "Racing Heritage",
                desc: "Born on the track, refined for the road. Championship winning DNA in every model."
              },
              {
                icon: ShieldCheck,
                title: "Unmatched Reliability",
                desc: "Honda's legendary build quality ensures your ride stands the test of time."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-secondary/30 p-8 rounded-3xl hover:bg-secondary/60 transition-colors"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-display mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-foreground text-background overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          {/* Decorative pattern or huge logo could go here */}
          <div className="w-[800px] h-[800px] bg-primary rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Ready to Ride?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Join thousands of satisfied riders. Find your perfect Honda today.
          </p>
          <Link href="/bikes">
            <button className="px-10 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/20 transition-all transform hover:-translate-y-1">
              View All 30 Models
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
