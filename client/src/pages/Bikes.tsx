import { useBikes } from "@/hooks/use-bikes";
import { BikeCard } from "@/components/BikeCard";
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

export default function Bikes() {
  const { data: bikes, isLoading } = useBikes();
  const [filter, setFilter] = useState<'all' | 'electric' | 'petrol'>('all');
  const [search, setSearch] = useState('');

  const filteredBikes = bikes?.filter(bike => {
    const matchesType = filter === 'all' || bike.type === filter;
    const matchesSearch = bike.name.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Our Collection</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Explore our range of {bikes?.length || 30} premium motorcycles, engineered for every rider.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between sticky top-24 z-30 bg-background/95 backdrop-blur py-4 border-b border-border/50">
          
          {/* Filter Tabs */}
          <div className="flex p-1 bg-secondary rounded-xl">
            {['all', 'electric', 'petrol'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type as any)}
                className={`
                  px-6 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all
                  ${filter === type 
                    ? 'bg-background text-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground'}
                `}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-auto md:min-w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search models..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
            />
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-[400px] bg-secondary/50 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBikes?.map((bike) => (
              <motion.div
                key={bike.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <BikeCard bike={bike} />
              </motion.div>
            ))}
          </div>
        )}

        {filteredBikes?.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <SlidersHorizontal className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">No bikes found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
}
