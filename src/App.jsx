import { useState, useEffect } from 'react';
import WeatherCard from './WeatherCard.jsx';
import WeatherCardInput from './WeatherCardInput.jsx';

function App() {
  function handleCityChange(e) {
    setCity(e.target.value);
  }

  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);
  const KEY = 'bac4e80b2ad142569ba194933262603';
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    
    setLoading(true);
    
    async function getData() {
      try {
        setError(null);
        const res = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=${KEY}&q=${city}`,
        );
        console.log(res);
        if (res.error) {
          throw new Error(`${res.error.message}`);
        }
        const data = await res.json();
        console.log(data);

        if (data.error) {
          throw new Error(`${data.error.message}`);
        }
        setWeatherData(data);
      } catch (err) {
        console.log(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, [city]);

function Loading() {
  return (<p>Loading...</p>)
}

function Error () {
  return(<p>{error}</p>)
}

function WeatherDataRender(){
  return(  <WeatherCard
            time={weatherData?.location?.localtime}
            city={`${weatherData?.location?.name}, ${weatherData?.location?.country}`}
            temperature={Math.round(weatherData?.current?.temp_c)}
            word={weatherData?.current?.condition?.text}
            icon={weatherData?.current?.condition?.icon}
            specifics={
              <>
                Humidity: {weatherData?.current?.humidity}%
                <br />
                Wind: {Math.round(weatherData?.current?.wind_kph)}%
              </>
            }
          />)
}


  return (
    <div className="app">
      <div className="weather-card__title">Weather Widget</div>
      <WeatherCardInput handleCityChange={handleCityChange} city={city} />
     {loading && <Loading/>}
     {error && <Error/>}
     {!loading && !error && weatherData && <WeatherDataRender/>}
    </div>
  );
}
export default App;
