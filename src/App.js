import React, { useState } from "react";
import axios from "axios";
import WeatherCard from "./WeatherCard";
import SearchBar from "./SearchBar";

const API_KEY = "9962fd472dd4d40b261079277252296a"; // Replace with your actual API key

function App() {
  const [weather, setWeather] = useState(null);

  const fetchWeather = async (city) => {
    try {
      const { data } = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(data);
    } catch (error) {
      alert("City not found!");
      setWeather(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-300 to-blue-500">
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold text-white mb-6 flex items-center">
          🌤️ React Weather App
        </h1>
        <SearchBar onSearch={fetchWeather} />
        <WeatherCard weather={weather} />
      </div>
    </div>
  );
}

export default App;