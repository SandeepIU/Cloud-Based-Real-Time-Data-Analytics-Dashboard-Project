import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { Thermometer, Droplets, AlertTriangle, Activity, Wifi, RefreshCw } from 'lucide-react';
import './App.css';

function App() {
  const [sensorData, setSensorData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState('');
  const [historyData, setHistoryData] = useState([]);
  const intervalRef = useRef(null);

  const metrics = {
    totalSensors: sensorData.length,
    avgTemp: sensorData.reduce((sum, sensor) => sum + sensor.temperature, 0) / sensorData.length || 0,
    warnings: sensorData.filter(sensor => sensor.temperature_status === 'WARNING').length,
    critical: sensorData.filter(sensor => sensor.temperature_status === 'CRITICAL').length,
  };

  const chartData = sensorData.map(sensor => ({
    name: sensor.sensor_id,
    temperature: sensor.temperature,
    humidity: sensor.humidity,
    status: sensor.temperature_status
  }));

  const statusData = [
    { name: 'Normal', value: sensorData.filter(s => s.temperature_status === 'NORMAL').length, color: '#00C851' },
    { name: 'Warning', value: sensorData.filter(s => s.temperature_status === 'WARNING').length, color: '#ffbb33' },
    { name: 'Critical', value: sensorData.filter(s => s.temperature_status === 'CRITICAL').length, color: '#ff4444' }
  ];

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/sensor-data');
      const newData = response.data;
      
      setSensorData(newData);
      setLastUpdate(new Date().toLocaleTimeString());

      setHistoryData(prev => {
        const updated = [...prev, {
          time: new Date().toLocaleTimeString(),
          avgTemp: newData.reduce((sum, s) => sum + s.temperature, 0) / newData.length,
          sensors: newData.length
        }];
        return updated.slice(-10);
      });
      
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    intervalRef.current = setInterval(fetchData, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <h2>Loading Azure Sensor Dashboard...</h2>
        <p>Connecting to Azure Stream Analytics</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-title">
            <Activity className="header-icon" />
            <div>
              <h1>Azure Real-Time Dashboard</h1>
              <p>Live sensor data from Azure Stream Analytics</p>
            </div>
          </div>
          <div className="header-status">
            <Wifi className="status-icon" />
            <span>Connected to Azure API</span>
            <button onClick={fetchData} className="refresh-btn">
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-icon sensors">
            <Activity size={24} />
          </div>
          <div className="card-content">
            <h3>Sensors</h3>
            <span className="card-value">{metrics.totalSensors}</span>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon temp">
            <Thermometer size={24} />
          </div>
          <div className="card-content">
            <h3>Avg Temp</h3>
            <span className="card-value">{metrics.avgTemp.toFixed(1)}°C</span>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon warning">
            <AlertTriangle size={24} />
          </div>
          <div className="card-content">
            <h3>Warnings</h3>
            <span className="card-value">{metrics.warnings}</span>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon critical">
            <AlertTriangle size={24} />
          </div>
          <div className="card-content">
            <h3>Critical</h3>
            <span className="card-value">{metrics.critical}</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="main-content">
        {/* Temperature Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Temperature Monitor</h3>
            <span>Temperature °C</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar 
                  dataKey="temperature" 
                  fill="#8884d8"
                  name="Temperature °C"
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`}
                      fill={
                        entry.status === 'CRITICAL' ? '#ff4444' :
                        entry.status === 'WARNING' ? '#ffaa00' : '#00C851'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Status Distribution</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sensor Details */}
        <div className="sensor-details-card">
          <div className="chart-header">
            <h3>Sensor Details</h3>
            <span>Real-time Values</span>
          </div>
          <div className="sensor-list">
            {sensorData.map(sensor => (
              <div key={sensor.sensor_id} className="sensor-detail-item">
                <div className="sensor-info">
                  <div className="sensor-name">{sensor.sensor_id}</div>
                  <div className={`sensor-status ${sensor.temperature_status.toLowerCase()}`}>
                    {sensor.temperature_status}
                  </div>
                </div>
                <div className="sensor-metrics">
                  <div className="metric">
                    <Thermometer size={16} />
                    <span>{sensor.temperature}°C</span>
                  </div>
                  <div className="metric">
                    <Droplets size={16} />
                    <span>{sensor.humidity}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Temperature Trend */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Temperature Trend</h3>
            <span>Last 10 readings</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={historyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="avgTemp" 
                  stroke="#8884d8" 
                  name="Average Temperature °C"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <span>Last updated: {lastUpdate}</span>
          <span>Azure Stream Analytics • Real-time Monitoring</span>
        </div>
      </footer>
    </div>
  );
}

export default App;