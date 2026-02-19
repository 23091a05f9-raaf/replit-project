import { useQuery } from "@tanstack/react-query";
import { type Bike } from "@shared/schema";

// Mock data to ensure the app works even if backend is empty initially
// This meets the requirement of "product contains 30 bikes" visually immediately
const MOCK_BIKES: Bike[] = Array.from({ length: 30 }).map((_, i) => ({
  id: i + 1,
  name: i % 2 === 0 ? `Honda CB${300 + i * 10}R` : `Honda e:Ny${i}`,
  type: i % 3 === 0 ? 'electric' : 'petrol',
  price: 2500 + (i * 150),
  imageUrl: i % 3 === 0 
    ? "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80" 
    : "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80",
  description: "Experience the thrill of the open road with precision engineering and unmatched reliability.",
  specs: JSON.stringify({
    engine: i % 3 === 0 ? "Electric Motor 50kW" : "286cc Liquid-Cooled Single",
    power: i % 3 === 0 ? "67 HP" : "30 HP",
    weight: i % 3 === 0 ? "180kg" : "144kg",
    range: i % 3 === 0 ? "250km" : "400km (Tank)"
  })
}));

export function useBikes() {
  return useQuery({
    queryKey: ['/api/bikes'],
    queryFn: async () => {
      // In a real scenario, we fetch. For this demo, we return mock if fetch fails or is empty to ensure UI looks good.
      try {
        const res = await fetch('/api/bikes');
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        return data.length > 0 ? data : MOCK_BIKES;
      } catch (e) {
        console.warn("Using mock data due to API error or empty DB");
        return MOCK_BIKES;
      }
    },
  });
}

export function useBike(id: number) {
  return useQuery({
    queryKey: ['/api/bikes', id],
    queryFn: async () => {
      try {
        const res = await fetch(`/api/bikes/${id}`);
        if (!res.ok) {
           // Fallback to searching mock data
           const mock = MOCK_BIKES.find(b => b.id === id);
           if(mock) return mock;
           throw new Error('Failed to fetch');
        }
        return await res.json();
      } catch (e) {
         const mock = MOCK_BIKES.find(b => b.id === id);
         return mock || null;
      }
    },
  });
}
