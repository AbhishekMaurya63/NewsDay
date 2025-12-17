import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get('city') || 'New York';
  const country = searchParams.get('country') || 'US';

  // Mock weather data for development
  const mockWeather = {
    main: {
      temp: Math.floor(Math.random() * 40) + 50, // 50-90°F
      feels_like: Math.floor(Math.random() * 40) + 50,
      humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
    },
    weather: [
      {
        main: ['Clear', 'Clouds', 'Rain', 'Snow'][Math.floor(Math.random() * 4)],
        description: ['Sunny', 'Partly cloudy', 'Light rain', 'Snow showers'][Math.floor(Math.random() * 4)],
        icon: '01d'
      }
    ],
    wind: {
      speed: Math.floor(Math.random() * 20) + 5, // 5-25 mph
    },
    name: city,
    sys: {
      country: country
    }
  };

  return NextResponse.json(mockWeather);
}