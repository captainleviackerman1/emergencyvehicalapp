import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Clock, Route, AlertTriangle, Truck, Siren, Shield } from 'lucide-react';
import type { VehicleType } from './LoginPage';

interface DashboardProps {
  vehicleType: VehicleType;
  onTaskSubmit: (taskData: TaskData) => void;
  onBackToLogin: () => void;
}

export interface TaskData {
  fromLocation: string;
  toLocation: string;
  emergencyType: string;
  vehicleType: VehicleType;
  priority: string;
}

const Dashboard: React.FC<DashboardProps> = ({ vehicleType, onTaskSubmit, onBackToLogin }) => {
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [emergencyType, setEmergencyType] = useState('');

  const vehicleConfig = {
    ambulance: {
      name: 'Ambulance',
      icon: Truck,
      color: 'ambulance',
      gradient: 'bg-gradient-ambulance',
      emergencyTypes: ['Medical Emergency', 'Cardiac Arrest', 'Accident Victim', 'Respiratory Distress', 'Trauma Response'],
    },
    fire: {
      name: 'Fire Engine',
      icon: Siren,
      color: 'fire',
      gradient: 'bg-gradient-fire',
      emergencyTypes: ['Structure Fire', 'Vehicle Fire', 'Rescue Operation', 'Hazmat Incident', 'Gas Leak'],
    },
    police: {
      name: 'Police',
      icon: Shield,
      color: 'police',
      gradient: 'bg-gradient-police',
      emergencyTypes: ['Traffic Accident', 'Criminal Activity', 'Domestic Dispute', 'Public Disturbance', 'Emergency Backup'],
    },
  };

  const config = vehicleConfig[vehicleType];
  const Icon = config.icon;

  const presetLocations = [
    'Downtown Medical Center',
    'Central Fire Station',
    'City Hospital',
    'Main Police Station',
    'Industrial District',
    'Residential Area North',
    'Shopping Complex',
    'Highway Junction 12',
  ];

  const handleSubmit = () => {
    if (fromLocation && toLocation && emergencyType) {
      const taskData: TaskData = {
        fromLocation,
        toLocation,
        emergencyType,
        vehicleType,
        priority: vehicleType === 'ambulance' ? 'CRITICAL' : vehicleType === 'fire' ? 'HIGH' : 'MEDIUM',
      };
      onTaskSubmit(taskData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-slide-in">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-full ${config.gradient}`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{config.name} Dispatch</h1>
              <p className="text-muted-foreground">Emergency Response Protocol Active</p>
            </div>
          </div>
          <Button variant="outline" onClick={onBackToLogin}>
            Change Vehicle
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Task Input Panel */}
          <Card className="p-6 animate-fade-in">
            <div className="flex items-center space-x-2 mb-6">
              <MapPin className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Mission Parameters</h2>
            </div>

            <div className="space-y-6">
              <div>
                <Label htmlFor="from" className="text-sm font-medium text-foreground mb-2 block">
                  FROM (Current Location)
                </Label>
                <Select value={fromLocation} onValueChange={setFromLocation}>
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue placeholder="Select departure point" />
                  </SelectTrigger>
                  <SelectContent>
                    {presetLocations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="to" className="text-sm font-medium text-foreground mb-2 block">
                  TO (Emergency Location)
                </Label>
                <Select value={toLocation} onValueChange={setToLocation}>
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue placeholder="Select emergency destination" />
                  </SelectTrigger>
                  <SelectContent>
                    {presetLocations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="emergency" className="text-sm font-medium text-foreground mb-2 block">
                  Emergency Type
                </Label>
                <Select value={emergencyType} onValueChange={setEmergencyType}>
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue placeholder="Select emergency type" />
                  </SelectTrigger>
                  <SelectContent>
                    {config.emergencyTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              className={`w-full mt-8 ${config.gradient} text-white font-semibold py-3 animate-pulse-glow`}
              onClick={handleSubmit}
              disabled={!fromLocation || !toLocation || !emergencyType}
            >
              <AlertTriangle className="w-5 h-5 mr-2" />
              DISPATCH EMERGENCY RESPONSE
            </Button>
          </Card>

          {/* Status Panel */}
          <Card className="p-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center space-x-2 mb-6">
              <Route className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">System Status</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
                <span className="text-foreground">Vehicle Status</span>
                <span className="text-green-400 font-semibold">READY</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
                <span className="text-foreground">AI Route Optimizer</span>
                <span className="text-blue-400 font-semibold">ACTIVE</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
                <span className="text-foreground">Traffic Control Link</span>
                <span className="text-green-400 font-semibold">CONNECTED</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
                <span className="text-foreground">Priority Level</span>
                <span className={`font-semibold ${
                  vehicleType === 'ambulance' ? 'text-red-400' : 
                  vehicleType === 'fire' ? 'text-orange-400' : 'text-blue-400'
                }`}>
                  {vehicleType === 'ambulance' ? 'CRITICAL' : 
                   vehicleType === 'fire' ? 'HIGH' : 'MEDIUM'}
                </span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-muted rounded-lg">
              <h3 className="font-semibold text-foreground mb-2">AI Optimization Features</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Real-time traffic analysis</li>
                <li>• Fastest route calculation</li>
                <li>• Junction prioritization</li>
                <li>• Emergency signal coordination</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;