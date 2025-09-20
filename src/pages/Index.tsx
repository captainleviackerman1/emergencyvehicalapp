import { useState } from 'react';
import LoginPage, { VehicleType } from '@/components/LoginPage';
import Dashboard, { TaskData } from '@/components/Dashboard';
import RouteMap from '@/components/RouteMap';

type AppState = 'login' | 'dashboard' | 'route';

const Index = () => {
  const [currentState, setCurrentState] = useState<AppState>('login');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | null>(null);
  const [taskData, setTaskData] = useState<TaskData | null>(null);

  const handleLogin = (vehicleType: VehicleType) => {
    setSelectedVehicle(vehicleType);
    setCurrentState('dashboard');
  };

  const handleTaskSubmit = (data: TaskData) => {
    setTaskData(data);
    setCurrentState('route');
  };

  const handleBackToDashboard = () => {
    setCurrentState('dashboard');
  };

  const handleBackToLogin = () => {
    setCurrentState('login');
    setSelectedVehicle(null);
    setTaskData(null);
  };

  if (currentState === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (currentState === 'dashboard' && selectedVehicle) {
    return (
      <Dashboard
        vehicleType={selectedVehicle}
        onTaskSubmit={handleTaskSubmit}
        onBackToLogin={handleBackToLogin}
      />
    );
  }

  if (currentState === 'route' && taskData) {
    return (
      <RouteMap
        taskData={taskData}
        onBackToDashboard={handleBackToDashboard}
      />
    );
  }

  return <LoginPage onLogin={handleLogin} />;
};

export default Index;
