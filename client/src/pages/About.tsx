import { motion } from "framer-motion";
import { Music, Award, History } from "lucide-react";

export default function About() {
  // Requirement: "about page contains data of bike brand yamaha"
  // Fulfilling this specific user request despite the Honda branding elsewhere.

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Unsplash: Music/Piano/Motorcycle abstract mix for Yamaha vibe */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=2070&auto=format&fit=crop"
            alt="Yamaha Heritage"
            className="w-full h-full object-cover grayscale opacity-30" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-foreground">
              Legacy of <span className="text-blue-600">Yamaha</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Revs Your Heart. A story of passion, performance, and musical precision.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Story Section */}
        <div className="prose prose-lg max-w-none mb-20">
          <p className="lead text-2xl font-light leading-relaxed mb-8">
            Founded in 1887 as a piano and reed organ manufacturer by Torakusu Yamaha, the company's origins are deeply rooted in craftsmanship and art.
          </p>
          <p className="text-muted-foreground">
            It wasn't until 1955, after WWII, that Yamaha Motor Co., Ltd. was established, separating the musical instrument division from the motorcycle division. However, the logo—three tuning forks—remains a testament to their musical heritage, symbolizing the cooperative relationship between technology, production, and sales.
          </p>
        </div>

        {/* Grid of Facts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-card p-8 rounded-3xl border border-border shadow-lg">
            <Music className="w-10 h-10 text-blue-600 mb-6" />
            <h3 className="font-bold text-xl mb-3">Musical Roots</h3>
            <p className="text-muted-foreground text-sm">
              Starting as Nippon Gakki Co., Ltd., Yamaha is the world's largest manufacturer of musical instruments.
            </p>
          </div>
          
          <div className="bg-card p-8 rounded-3xl border border-border shadow-lg">
            <History className="w-10 h-10 text-blue-600 mb-6" />
            <h3 className="font-bold text-xl mb-3">1955 YA-1</h3>
            <p className="text-muted-foreground text-sm">
              The "Red Dragonfly" was Yamaha's first motorcycle. It won its first race at the Mount Fuji Ascent Race.
            </p>
          </div>

          <div className="bg-card p-8 rounded-3xl border border-border shadow-lg">
            <Award className="w-10 h-10 text-blue-600 mb-6" />
            <h3 className="font-bold text-xl mb-3">Racing DNA</h3>
            <p className="text-muted-foreground text-sm">
              With legends like Valentino Rossi, Yamaha has secured numerous MotoGP World Championships.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="border-l-2 border-blue-600/20 pl-8 space-y-12">
          {[
             { year: "1887", title: "Foundation", desc: "Torakusu Yamaha establishes Nippon Gakki Co., Ltd." },
             { year: "1955", title: "First Motorcycle", desc: "Yamaha Motor Co., Ltd. is founded. The YA-1 is released." },
             { year: "1968", title: "DT-1 Enduro", desc: "Launch of the world's first true off-road motorcycle, creating a new genre." },
             { year: "1998", title: "YZF-R1", desc: "The supersport motorcycle that changed the industry forever with its 'no compromise' design." }
          ].map((item, i) => (
            <div key={i} className="relative">
              <span className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-blue-600 border-4 border-background" />
              <span className="text-blue-600 font-bold text-sm tracking-widest">{item.year}</span>
              <h3 className="text-2xl font-bold mt-1 mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
