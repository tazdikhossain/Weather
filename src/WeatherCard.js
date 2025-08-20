import React from "react";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <div className="bg-white bg-opacity-90 p-6 rounded-xl shadow-lg text-center w-72">
      <h2 className="text-2xl font-bold mb-2">{weather.name}, {weather.sys.country}</h2>
      <img src={iconUrl} alt={weather.weather[0].description} className="mx-auto mb-2" />
      <p className="text-xl capitalize mb-2">{weather.weather[0].description}</p>
      <p className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</p>
      <p className="mt-2 text-gray-700">Feels like: {Math.round(weather.main.feels_like)}°C</p>
      <p className="text-gray-700">Humidity: {weather.main.humidity}%</p>
    </div>
  );
};

export default WeatherCard;