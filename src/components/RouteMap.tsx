import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, MapPin, Clock, Route, MessageSquare, CheckCircle } from 'lucide-react';
import type { TaskData } from './Dashboard';

interface RouteMapProps {
  taskData: TaskData;
  onBackToDashboard: () => void;
}

interface RoutePoint {
  id: string;
  name: string;
  type: 'start' | 'junction' | 'police' | 'destination';
  coordinates: { x: number; y: number };
  eta?: string;
}

const RouteMap: React.FC<RouteMapProps> = ({ taskData, onBackToDashboard }) => {
  const [currentPosition, setCurrentPosition] = useState(0);
  const [messageGenerated, setMessageGenerated] = useState(false);
  const [eta, setEta] = useState('12:45');

  const routePoints: RoutePoint[] = [
    { id: 'start', name: taskData.fromLocation, type: 'start', coordinates: { x: 10, y: 80 } },
    { id: 'j1', name: 'Junction Alpha-7', type: 'junction', coordinates: { x: 30, y: 60 }, eta: '2 min' },
    { id: 'p1', name: 'Traffic Control Point', type: 'police', coordinates: { x: 50, y: 40 }, eta: '5 min' },
    { id: 'j2', name: 'Main Street Junction', type: 'junction', coordinates: { x: 70, y: 30 }, eta: '8 min' },
    { id: 'dest', name: taskData.toLocation, type: 'destination', coordinates: { x: 90, y: 20 } },
  ];

  const vehicleConfig = {
    ambulance: { color: 'ambulance', gradient: 'bg-gradient-ambulance' },
    fire: { color: 'fire', gradient: 'bg-gradient-fire' },
    police: { color: 'police', gradient: 'bg-gradient-police' },
  };

  const config = vehicleConfig[taskData.vehicleType];

  const trafficMessage = `${taskData.vehicleType.toUpperCase()} DISPATCH: ${taskData.vehicleType === 'ambulance' ? 'Ambulance' : taskData.vehicleType === 'fire' ? 'Fire Engine' : 'Police Unit'} from ${taskData.fromLocation} to ${taskData.toLocation}. Emergency: ${taskData.emergencyType}. Route includes 3 junctions, 2 police control points. Priority: ${taskData.priority}. ETA: ${eta}. Please clear designated route and coordinate traffic signals.`;

  useEffect(() => {
    // Simulate vehicle movement
    const interval = setInterval(() => {
      setCurrentPosition((prev) => (prev + 1) % routePoints.length);
    }, 2000);

    // Generate traffic message after 3 seconds
    const messageTimeout = setTimeout(() => {
      setMessageGenerated(true);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(messageTimeout);
    };
  }, [routePoints.length]);

  const getPointStyle = (point: RoutePoint, index: number) => {
    const baseStyle = "absolute w-4 h-4 rounded-full border-2 border-white transform -translate-x-2 -translate-y-2 transition-all duration-500";
    
    if (index === currentPosition) {
      return `${baseStyle} ${config.gradient} animate-emergency-pulse scale-150`;
    }
    
    if (index < currentPosition) {
      return `${baseStyle} bg-green-500`;
    }
    
    switch (point.type) {
      case 'start':
        return `${baseStyle} bg-blue-500`;
      case 'junction':
        return `${baseStyle} bg-yellow-500`;
      case 'police':
        return `${baseStyle} bg-purple-500`;
      case 'destination':
        return `${baseStyle} bg-red-500`;
      default:
        return `${baseStyle} bg-gray-500`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-slide-in">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Route Navigation</h1>
            <p className="text-muted-foreground">AI-Optimized Emergency Route Active</p>
          </div>
          <Button variant="outline" onClick={onBackToDashboard}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Visualization */}
          <Card className="lg:col-span-2 p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">Live Route Map</h2>
              <Badge className={`${config.gradient} text-white`}>
                {taskData.priority} PRIORITY
              </Badge>
            </div>

            {/* Simulated Map */}
            <div className="relative h-96 bg-muted rounded-lg overflow-hidden">
              {/* Grid background */}
              <div className="absolute inset-0 opacity-20">
                <div className="grid grid-cols-10 grid-rows-10 h-full">
                  {Array.from({ length: 100 }).map((_, i) => (
                    <div key={i} className="border border-gray-600" />
                  ))}
                </div>
              </div>

              {/* Route line */}
              <svg className="absolute inset-0 w-full h-full">
                <polyline
                  points={routePoints.map(p => `${p.coordinates.x * 4},${p.coordinates.y * 4}`).join(' ')}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-primary"
                  strokeDasharray="10,5"
                />
              </svg>

              {/* Route points */}
              {routePoints.map((point, index) => (
                <div
                  key={point.id}
                  className={getPointStyle(point, index)}
                  style={{
                    left: `${point.coordinates.x}%`,
                    top: `${point.coordinates.y}%`,
                  }}
                  title={point.name}
                />
              ))}

              {/* Labels */}
              {routePoints.map((point) => (
                <div
                  key={`${point.id}-label`}
                  className="absolute text-xs text-foreground bg-black/70 px-2 py-1 rounded transform -translate-x-1/2"
                  style={{
                    left: `${point.coordinates.x}%`,
                    top: `${point.coordinates.y - 8}%`,
                  }}
                >
                  {point.name}
                  {point.eta && <div className="text-yellow-400">ETA: {point.eta}</div>}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span className="text-sm text-muted-foreground">Start Point</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="text-sm text-muted-foreground">Junction</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full" />
                <span className="text-sm text-muted-foreground">Traffic Control</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="text-sm text-muted-foreground">Destination</span>
              </div>
            </div>
          </Card>

          {/* Status Panel */}
          <div className="space-y-6">
            {/* Mission Info */}
            <Card className="p-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="font-semibold text-foreground mb-4">Mission Details</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-green-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-foreground">From</div>
                    <div className="text-sm text-muted-foreground">{taskData.fromLocation}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-red-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-foreground">To</div>
                    <div className="text-sm text-muted-foreground">{taskData.toLocation}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <Route className="w-4 h-4 text-blue-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-foreground">Emergency Type</div>
                    <div className="text-sm text-muted-foreground">{taskData.emergencyType}</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Traffic Control Message */}
            <Card className="p-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center space-x-2 mb-4">
                <MessageSquare className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-foreground">Traffic Control Alert</h3>
                {messageGenerated && <CheckCircle className="w-4 h-4 text-green-400" />}
              </div>
              
              {messageGenerated ? (
                <div className="space-y-3">
                  <Badge variant="outline" className="text-green-400 border-green-400">
                    MESSAGE SENT
                  </Badge>
                  <div className="p-3 bg-accent rounded text-sm text-foreground">
                    {trafficMessage}
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <div className="animate-pulse-glow w-2 h-2 bg-yellow-400 rounded-full" />
                  <span className="text-sm text-muted-foreground">Generating alert message...</span>
                </div>
              )}
            </Card>

            {/* ETA Timer */}
            <Card className="p-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-foreground">Estimated Time</h3>
              </div>
              <div className="text-2xl font-bold text-foreground">{eta}</div>
              <div className="text-sm text-muted-foreground">
                Current Position: {routePoints[currentPosition]?.name}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteMap;