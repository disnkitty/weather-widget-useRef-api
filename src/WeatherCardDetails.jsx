function WeatherCardDetails({time, icon, city, temperature, word, specifics}) {
  return (
    <div className="weather-card__details">
      <div className="weather-card__time">Updated: {time}</div>
      <div className="weather-card__city">{city}</div>
      <img  className="weather-card__icon" src={`https:${icon}`}/>
    
      <div className="weather-card__temperature">{temperature}  C</div>
      <div className="weather-card__word">{word}</div>
      <div className="weather-card__specifics">{specifics}</div>
    </div>
  );
}

export default WeatherCardDetails;
