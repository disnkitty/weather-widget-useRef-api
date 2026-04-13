function WeatherCardInput({handleCityChange, city}) {
  return (
    <div className="weather-card__input">
      <input type="text" placeholder="Enter the city name" onChange={handleCityChange} value={city}/>
    </div>
  );
}

export default WeatherCardInput;
