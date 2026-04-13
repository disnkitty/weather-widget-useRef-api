import WeatherCardInput from './WeatherCardInput';
import WeatherCardDetails from './WeatherCardDetails';
function WeatherCard({ city, icon, time, temperature, word, specifics }) {
  return (
    <div className="weather-card">
      <div className="weather-card__content">
        <WeatherCardDetails
          city={city}
          time={time}
          temperature={temperature}
          word={word}
          specifics={specifics}
          icon={icon}
        />
      </div>
    </div>
  );
}

export default WeatherCard;
