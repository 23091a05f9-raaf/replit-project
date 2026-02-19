import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.bikes.list.path, async (req, res) => {
    const bikes = await storage.getBikes();
    res.json(bikes);
  });

  app.get(api.bikes.get.path, async (req, res) => {
    const bike = await storage.getBike(Number(req.params.id));
    if (!bike) {
      return res.status(404).json({ message: 'Bike not found' });
    }
    res.json(bike);
  });

  // Seed data on startup
  await seedDatabase();

  return httpServer;
}

export async function seedDatabase() {
  const existingBikes = await storage.getBikes();
  if (existingBikes.length === 0) {
    const bikeTypes = ['petrol', 'electric'];
    const petrolBikes = [
      { name: "Honda SP 125", price: 85000, desc: "A sporty commuter bike with great mileage.", img: "/images/honda-sp125.jpg" },
      { name: "Honda Shine 125", price: 79000, desc: "Refined 125cc engine for smooth daily commutes.", img: "/images/honda-sp125.jpg" },
      { name: "Honda Unicorn", price: 105000, desc: "Premium 160cc motorcycle known for comfort.", img: "/images/honda-cb350.jpg" },
      { name: "Honda Hornet 2.0", price: 139000, desc: "Aggressive street fighter with 184cc engine.", img: "/images/honda-cbr1000.jpg" },
      { name: "Honda CB200X", price: 146000, desc: "Urban explorer for city and weekend rides.", img: "/images/honda-cb350.jpg" },
      { name: "Honda CB350RS", price: 215000, desc: "Modern classic with sporty ergonomics.", img: "/images/honda-cb350.jpg" },
      { name: "Honda H'ness CB350", price: 210000, desc: "Majestic retro cruiser with thumping exhaust.", img: "/images/honda-cb350.jpg" },
      { name: "Honda CB300F", price: 170000, desc: "Naked streetfighter with powerful torque.", img: "/images/honda-cbr1000.jpg" },
      { name: "Honda CB300R", price: 240000, desc: "Neo Sports Café racer style.", img: "/images/honda-cbr1000.jpg" },
      { name: "Honda Gold Wing", price: 3900000, desc: "The ultimate touring machine.", img: "/images/honda-cb350.jpg" },
      { name: "Honda CBR650R", price: 935000, desc: "Middleweight inline-four sports bike.", img: "/images/honda-cbr1000.jpg" },
      { name: "Honda CBR1000RR-R", price: 2300000, desc: "Track-focused fireblade superbike.", img: "/images/honda-cbr1000.jpg" },
      { name: "Honda XL750 Transalp", price: 1100000, desc: "Adventure tourer for all terrains.", img: "/images/honda-cb350.jpg" },
      { name: "Honda NX500", price: 590000, desc: "Compact adventure crossover.", img: "/images/honda-cb350.jpg" },
      { name: "Honda Activa 6G", price: 76000, desc: "India's most loved petrol scooter.", img: "/images/honda-activa.jpg" },
      { name: "Honda Dio 125", price: 83000, desc: "Sporty scooter with bold graphics.", img: "/images/honda-activa.jpg" },
      { name: "Honda Activa 125", price: 82000, desc: "Premium 125cc scooter.", img: "/images/honda-activa.jpg" },
      { name: "Honda CD 110 Dream", price: 73000, desc: "Most affordable Honda commuter.", img: "/images/honda-sp125.jpg" },
      { name: "Honda Livo", price: 78000, desc: "Stylish 110cc commuter bike.", img: "/images/honda-sp125.jpg" },
      { name: "Honda CB500X", price: 580000, desc: "Parallel-twin adventure bike.", img: "/images/honda-cb350.jpg" },
    ];

    const electricBikes = [
      { name: "Honda EM1 e:", price: 120000, desc: "Urban electric scooter with swappable battery.", img: "/images/honda-em1.jpg" },
      { name: "Honda U-Go", price: 85000, desc: "Lightweight electric scooter for city use.", img: "/images/honda-em1.jpg" },
      { name: "Honda Cub e:", price: 110000, desc: "Electric revival of the classic Super Cub.", img: "/images/honda-em1.jpg" },
      { name: "Honda Dax e:", price: 115000, desc: "Fun and compact electric mini-bike.", img: "/images/honda-em1.jpg" },
      { name: "Honda Zoomer e:", price: 125000, desc: "Rugged design electric scooter.", img: "/images/honda-em1.jpg" },
      { name: "Honda SC e: Concept", price: 150000, desc: "Futuristic electric scooter concept.", img: "/images/honda-em1.jpg" },
      { name: "Honda Benly e:", price: 140000, desc: "Electric cargo scooter for delivery.", img: "/images/honda-em1.jpg" },
      { name: "Honda Gyro e:", price: 160000, desc: "Three-wheeled electric business scooter.", img: "/images/honda-em1.jpg" },
      { name: "Honda Gyro Canopy e:", price: 180000, desc: "Roofed three-wheeler for all-weather.", img: "/images/honda-em1.jpg" },
      { name: "Honda Activa Electric", price: 110000, desc: "Upcoming electric version of the legend.", img: "/images/honda-em1.jpg" },
    ];

    const allBikes = [...petrolBikes.map(b => ({ ...b, type: 'petrol' })), ...electricBikes.map(b => ({ ...b, type: 'electric' }))];

    for (const bike of allBikes) {
      await storage.createBike({
        name: bike.name,
        type: bike.type,
        price: bike.price,
        imageUrl: bike.img,
        description: bike.desc,
        specs: "Engine/Motor: High Performance\nBrakes: Disc/Drum\nWarranty: 5 Years",
      });
    }
    console.log("Database seeded with 30 bikes");
  }
}
