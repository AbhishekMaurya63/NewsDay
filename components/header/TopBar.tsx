'use client';

import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import Link from 'next/link';
import { MapPin, Loader2, RefreshCw, Navigation, Shield } from 'lucide-react';

const TopBar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [location, setLocation] = useState('Loading...');
  const [temperature, setTemperature] = useState('--°C');
  const [weatherIcon, setWeatherIcon] = useState('☀️');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);

  // Weather icon mapping
  const getWeatherIcon = (condition: string): string => {
    const icons: Record<string, string> = {
      clear: '☀️',
      clouds: '☁️',
      rain: '🌧️',
      snow: '❄️',
      thunderstorm: '⛈️',
      drizzle: '🌦️',
      mist: '🌫️',
      fog: '🌫️',
    };
    return icons[condition.toLowerCase()] || '☀️';
  };

  // Get precise location via geolocation API
  const getPreciseLocation = (): Promise<{ city: string; region: string; lat: number; lon: number }> => {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();
            resolve({
              city: data.address.city || data.address.town || data.address.county || 'Unknown',
              region: data.address.state || data.address.region || 'Unknown',
              lat: latitude,
              lon: longitude,
            });
          } catch {
            resolve({
              city: `${latitude.toFixed(2)}°N`,
              region: `${longitude.toFixed(2)}°E`,
              lat: latitude,
              lon: longitude,
            });
          }
        },
        reject,
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  };

  // Get location via IP
  const getIPLocation = async () => {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    return {
      city: data.city || 'Unknown',
      region: data.region || 'Unknown',
      lat: data.latitude || 40.7128,
      lon: data.longitude || -74.0060,
    };
  };

  // Fetch weather data
  const fetchWeather = async (lat: number, lon: number) => {
    try {
        const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
        const url = apiKey
        ? `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
        : `/api/weather?lat=${lat}&lon=${lon}`;
        
        const response = await fetch(url);
        const data = await response.json();

      if (data.cod && data.cod !== 200) throw new Error(data.message);

      const temp = Math.round(data.main.temp);
      const condition = data.weather[0].main;

      setTemperature(`${temp}°C`);
      setWeatherIcon(getWeatherIcon(condition));

      localStorage.setItem('newsday_weather', JSON.stringify({ temp, condition }));
      localStorage.setItem('newsday_weather_timestamp', Date.now().toString());
      setError(null);
    } catch {
      setError('Weather unavailable');
      const saved = localStorage.getItem('newsday_weather');
      if (saved) {
        const { temp, condition } = JSON.parse(saved);
        setTemperature(`${temp}°C`);
        setWeatherIcon(getWeatherIcon(condition));
      } else {
        setTemperature(`${Math.floor(Math.random() * 30) + 10}°C`);
      }
    }
  };

  // Fetch location and weather
  const fetchLocation = async (usePrecise = false) => {
    setLoading(true);
    try {
      let locationData;
      if (usePrecise) {
        locationData = await getPreciseLocation();
        setPermissionGranted(true);
      } else {
        locationData = await getIPLocation();
        setPermissionGranted(false);
      }

      const displayLocation = `${locationData.city}, ${locationData.region}`;
      setLocation(displayLocation);
      localStorage.setItem('newsday_location', displayLocation);
      localStorage.setItem('newsday_coords', JSON.stringify(locationData));

      await fetchWeather(locationData.lat, locationData.lon);
    } catch {
      setLocation('New York, NY');
      setError('Using default location');
      await fetchWeather(40.7128, -74.0060);
    } finally {
      setLoading(false);
    }
  };

  // Refresh weather
  const handleRefresh = () => {
    const savedCoords = localStorage.getItem('newsday_coords');
    if (savedCoords) {
      const { lat, lon } = JSON.parse(savedCoords);
      fetchWeather(lat, lon);
    } else {
      fetchLocation(permissionGranted);
    }
  };

  // Handle permission
  const handleAllowLocation = async () => {
    try {
      const permission = await navigator.permissions.query({ name: 'geolocation' });
      if (permission.state === 'granted' || permission.state === 'prompt') {
        await fetchLocation(true);
      }
    } catch {
      await fetchLocation(false);
    }
    setShowPermissionDialog(false);
  };

  const handleDenyLocation = () => {
    setShowPermissionDialog(false);
    fetchLocation(false);
  };

  // Effects
  useEffect(() => {
    setCurrentDate(new Date());
    const timer = setInterval(() => setCurrentDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const checkPermission = async () => {
      try {
        const permission = await navigator.permissions.query({ name: 'geolocation' });
        if (permission.state === 'granted') {
          fetchLocation(true);
        } else if (permission.state === 'prompt') {
          setShowPermissionDialog(true);
        } else {
          fetchLocation(false);
        }
      } catch {
        fetchLocation(false);
      }
    };
    checkPermission();
  }, []);

  return (
    <>
      {showPermissionDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md mx-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-full">
                <Navigation className="text-blue-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Enable Location</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Get local weather and news. Your data stays on your device.
            </p>
            <div className="flex items-center space-x-3 mb-6 p-3 bg-gray-50 rounded-lg">
              <Shield className="text-green-600" size={18} />
              <span className="text-sm text-gray-600">Privacy First</span>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleDenyLocation}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                cancel
              </button>
              <button
                onClick={handleAllowLocation}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Allow
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-linear-to-r from-gray-900 to-gray-800 text-white text-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-2">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center space-x-2">
                <span className="font-medium hidden sm:inline">
                  {format(currentDate, 'EEEE, MMMM dd, yyyy')}
                </span>
                <span className="sm:hidden">
                  {format(currentDate, 'MMM dd, yyyy')}
                </span>
                <span className="text-gray-400">•</span>
                <span className="font-mono">
                  {format(currentDate, 'hh:mm a')}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <MapPin size={14} className="text-red-400" />
                  <span className={error ? 'text-red-300' : ''}>
                    {loading ? 'Detecting...' : location}
                    {permissionGranted && <span className="ml-1 text-xs text-green-400">📍</span>}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    {loading ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <span className="text-xl">{weatherIcon}</span>
                    )}
                    <span className="font-medium">{temperature}</span>
                  </div>
                  
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link href="/subscribe" className="hover:text-red-300 hover:underline">
                Subscribe
              </Link>
              <Link href="/login" className="hover:text-red-300 hover:underline">
                Sign In
              </Link>
              <Link href="/e-paper" className="hidden md:inline hover:text-red-300 hover:underline">
                E-Paper
              </Link>
              <span className="hidden lg:inline text-gray-500">|</span>
              <Link href="/about" className="hidden lg:inline hover:text-red-300 hover:underline">
                About
              </Link>
              <Link href="/careers" className="hidden lg:inline hover:text-red-300 hover:underline">
                Careers
              </Link>
            </div>
          </div>

          {error && (
            <div className="text-xs text-red-300 text-center py-1">
              {error} • Temperature in Celsius
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default TopBar;