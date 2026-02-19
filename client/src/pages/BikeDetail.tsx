import { useBike } from "@/hooks/use-bikes";
import { useRoute, Link } from "wouter";
import { ArrowLeft, Check, Calendar, Gauge, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function BikeDetail() {
  const [, params] = useRoute("/bikes/:id");
  const id = parseInt(params?.id || "0");
  const { data: bike, isLoading } = useBike(id);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!bike) return <div className="min-h-screen flex items-center justify-center">Bike not found</div>;

  const specs = JSON.parse(bike.specs || "{}");

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/bikes" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Collection
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Image Side */}
          <div className="space-y-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-secondary border border-border/50 shadow-2xl shadow-black/5">
              <img 
                src={bike.imageUrl} 
                alt={bike.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
               {/* Decorative thumbnails - reusing same image for demo */}
               {[1,2,3].map(i => (
                 <div key={i} className="aspect-square rounded-xl overflow-hidden opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                   <img src={bike.imageUrl} className="w-full h-full object-cover" />
                 </div>
               ))}
            </div>
          </div>

          {/* Content Side */}
          <div className="flex flex-col justify-center">
            <div className="mb-2">
              <Badge variant="outline" className="uppercase tracking-widest text-xs font-bold px-3 py-1 border-primary/20 text-primary">
                {bike.type} Series
              </Badge>
            </div>
            
            <h1 className="font-display text-5xl font-bold mb-4">{bike.name}</h1>
            <p className="text-3xl font-light text-primary mb-8">${bike.price.toLocaleString()}</p>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              {bike.description}
            </p>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-6 mb-12">
              {Object.entries(specs).map(([key, value]) => (
                <div key={key} className="bg-secondary/40 p-4 rounded-xl border border-border/50">
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">{key}</p>
                  <p className="font-display font-bold text-lg">{String(value)}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
               <Link href="/contact" className="flex-1">
                 <button className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]">
                   Enquire Now
                 </button>
               </Link>
               <button className="flex-1 py-4 bg-white border border-border text-foreground rounded-xl font-bold text-lg hover:bg-secondary transition-all">
                 Download Brochure
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
