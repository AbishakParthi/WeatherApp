import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import searchIcon from "/images/search.webp";
import sunIcon from "/images/sun.webp";
import cloudyIcon from "/images/cloudy.webp";
import drizzleIcon from "/images/drizzle.webp";
import rainIcon from "/images/rain.webp";
import windIcon from "/images/wind.webp";
import snowIcon from "/images/snow.webp";
import humidityIcon from "/images/humidity.webp";
const WeatherDetails = ({icon,temp,city,country,lat,log,humidity,wind}) => {
    return (
        <>
        <div className="image">
        <img src={icon} alt="Image" />
        </div>
        <div className="temp">{temp}℃</div>
        <div className="location">{city}</div>
        <div className="country">{country}</div>
        <div className="cord">
            <div>
                <span className="lat">latitude</span>
                <span>{lat}</span>
            </div>
            <div>
                <span className="log">longitude</span>
                <span>{log}</span>
            </div>
        </div>
        <div className="data-container">
            <div className="element">
                <img className="icon" src={humidityIcon} alt="humidity" />
                <div className="data">
                    <div className="humidity-percent">{humidity}%</div>
                    <div className="text">Humidity</div>
                </div>
            </div>
            <div className="element">
                <img className="icon" src={windIcon} alt="wind" />
                <div className="data">
                    <div className="wind-percent">{wind}km/h</div>
                    <div className="text">Wind Speed</div>
                </div>
            </div>
        </div>
        </>
    )
}
WeatherDetails.propTypes = {
    icon: PropTypes.string.isRequired,
    temp: PropTypes.number.isRequired,
    city: PropTypes.string.isRequired,
    country: PropTypes.string.isRequired,
    humidity: PropTypes.number.isRequired,
    wind: PropTypes.number.isRequired,
    lat: PropTypes.number.isRequired,
    log: PropTypes.number.isRequired
}
export const WeatherApp = () => {
    let api_key = import.meta.env.VITE_WEA_API_KEY;
    const[text, setText] = useState("Chennai")
    const [icon, setIcon] = useState(snowIcon)
    const [temp, setTemp] = useState(0)
    const [city, setCity] = useState("")
    const [country, setCountry] = useState("")
    const [lat, setLat] = useState(0)
    const [log, setLog] = useState(0)
    const [humidity, setHumidity] = useState(0)
    const [wind, setWind] = useState(0)
    const [cityNotFound, setCityNotFound] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null);
    const weatherIconMap = {
        "01d": sunIcon,
        "01n": sunIcon,
        "02d": cloudyIcon,
        "02n": cloudyIcon,
        "03d": drizzleIcon,
        "03n": drizzleIcon,
        "04d": drizzleIcon,
        "04n": drizzleIcon,
        "09d": rainIcon,
        "09n": rainIcon,
        "010d": rainIcon,
        "010n": rainIcon,
        "013d": snowIcon,
        "013n": snowIcon,
    }
    const Search = async () => {
        setLoading(true)
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`;
    try{
        let res = await fetch(url)
        let data = await res.json()
        if(data.cod == "404"){
            console.error("City not found")
            setCityNotFound(true)
            setLoading(false)
            return;
        }
        setHumidity(data.main.humidity)
        setWind(data.wind.speed)
        setTemp(Math.floor(data.main.temp))
        setCity(data.name)
        setCountry(data.sys.country)
        setLat(data.coord.lat)
        setLog(data.coord.lon)
        const weatherIconCode = data.weather[0].icon;
        setIcon(weatherIconMap[weatherIconCode] || sunIcon)
        setCityNotFound(false)
    } catch(error){
        console.error("An error occurred: ",error.message)
        setError("An error occurred while fetching weather data.");
    } finally{
        setLoading(false)
    }
}
const handleCity = (e) => {
    setText(e.target.value)
}
const handleKeyDown = (e) => {
    if(e.key === "Enter"){
        Search();
    }
}
useEffect(function (){
    Search();
}, [])
    return (
        <>
        <div className="container">
            <div className="input-container">
                <input type="text" className="cityInput" placeholder="Search City" onChange={handleCity} value={text} onKeyDown={handleKeyDown}/>
                <div className="search-icon" onClick={() => Search()}>
                    <img src={searchIcon} alt="" />
                </div>
            </div>
            {loading && <div className="loading-message">Loading...</div>}
            {error && <div className="error-message">{error}</div>}
            {cityNotFound && <div className="city-not-found">City not found!</div>}
            {!loading && !cityNotFound && <WeatherDetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log} humidity={humidity} wind={wind}/>}
            <p className="copyright">
                Designed by <span>Parthi</span>
            </p>
        </div>
        </>
    )
}