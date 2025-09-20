import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Truck, Siren, Shield } from 'lucide-react';

export type VehicleType = 'ambulance' | 'fire' | 'police';

interface LoginPageProps {
  onLogin: (vehicleType: VehicleType) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | null>(null);

  const vehicles = [
    {
      type: 'ambulance' as VehicleType,
      name: 'Ambulance',
      icon: Truck,
      description: 'Emergency Medical Response',
      gradient: 'bg-gradient-ambulance',
      glow: 'shadow-glow-ambulance',
    },
    {
      type: 'fire' as VehicleType,
      name: 'Fire Engine',
      icon: Siren,
      description: 'Fire & Rescue Operations',
      gradient: 'bg-gradient-fire',
      glow: 'shadow-glow-fire',
    },
    {
      type: 'police' as VehicleType,
      name: 'Police',
      icon: Shield,
      description: 'Law Enforcement Response',
      gradient: 'bg-gradient-police',
      glow: 'shadow-glow-police',
    },
  ];

  const handleVehicleSelect = (vehicleType: VehicleType) => {
    setSelectedVehicle(vehicleType);
    setTimeout(() => onLogin(vehicleType), 300);
  };

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center p-4">
      <div className="w-full max-w-4xl animate-fade-in">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-foreground mb-4 animate-pulse-glow">
            EMERGENCY DISPATCH
          </h1>
          <p className="text-xl text-muted-foreground">
            Select your emergency vehicle to begin dispatch protocol
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {vehicles.map((vehicle, index) => {
            const Icon = vehicle.icon;
            const isSelected = selectedVehicle === vehicle.type;
            
            return (
              <Card
                key={vehicle.type}
                className={`relative overflow-hidden bg-card border-border cursor-pointer transition-all duration-500 hover:scale-105 ${
                  isSelected ? `${vehicle.glow} animate-emergency-pulse` : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => handleVehicleSelect(vehicle.type)}
              >
                <div className="p-8 text-center">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${vehicle.gradient} mb-6`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {vehicle.name}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6">
                    {vehicle.description}
                  </p>
                  
                  <Button 
                    variant="outline" 
                    className="w-full transition-all duration-300 hover:bg-accent"
                  >
                    SELECT UNIT
                  </Button>
                </div>
                
                {/* Animated background effect */}
                <div className={`absolute inset-0 ${vehicle.gradient} opacity-0 hover:opacity-10 transition-opacity duration-300`} />
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            Emergency Response Protocol • AI-Powered Route Optimization • Real-Time Traffic Control
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;