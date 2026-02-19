import { Bike } from "@shared/schema";
import { Link } from "wouter";
import { ArrowRight, Zap, Fuel } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface BikeCardProps {
  bike: Bike;
}

export function BikeCard({ bike }: BikeCardProps) {
  return (
    <div className="group relative bg-card rounded-3xl border border-border/50 overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
      {/* Image Container */}
      <div className="aspect-[4/3] overflow-hidden relative bg-muted">
        <div className="absolute top-4 right-4 z-10">
          <Badge 
            variant={bike.type === 'electric' ? 'default' : 'secondary'}
            className={bike.type === 'electric' 
              ? "bg-emerald-500 hover:bg-emerald-600 border-none" 
              : "bg-white/90 backdrop-blur text-foreground border-white/20"}
          >
            {bike.type === 'electric' ? (
              <><Zap className="w-3 h-3 mr-1 fill-current" /> Electric</>
            ) : (
              <><Fuel className="w-3 h-3 mr-1" /> Petrol</>
            )}
          </Badge>
        </div>
        
        {/* Unsplash Image */}
        <img 
          src={bike.imageUrl} 
          alt={bike.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
        
        <div className="absolute bottom-4 left-4 text-white">
          <p className="text-xs font-medium uppercase tracking-wider opacity-90 mb-1">Starting at</p>
          <p className="text-2xl font-bold font-display">${bike.price.toLocaleString()}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold font-display mb-2 text-foreground group-hover:text-primary transition-colors">
          {bike.name}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-6">
          {bike.description}
        </p>

        <Link href={`/bikes/${bike.id}`} className="block">
          <button className="w-full py-3 rounded-xl border border-border bg-background text-foreground font-semibold text-sm hover:bg-foreground hover:text-background transition-all duration-300 flex items-center justify-center gap-2 group/btn">
            View Details
            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
          </button>
        </Link>
      </div>
    </div>
  );
}
