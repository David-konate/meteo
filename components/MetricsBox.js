import { degToCompass } from "../services/converters";
import { getWindSpeed } from "../services/helpers";
import { MetricsCard } from "./MetricsCard";
import styles from "./MetricsBox.module.css";

export const MetricsBox = ({ weatherData, unitSystem }) => {
  const { current_weather, hourly, daily } = weatherData;

  // heure actuelle
  const currentHour = new Date().toISOString().slice(0, 13);

  // index correspondant dans le tableau hourly
  let hourIndex = 0;

  for (let i = 0; i < hourly.time.length; i++) {
    if (hourly.time[i] === currentHour) {
      hourIndex = i;
      break;
    }
  }

  const humidity = hourly.relative_humidity_2m[hourIndex];
  const windspeed = current_weather.windspeed;
  const winddirection = current_weather.winddirection;

  // on supprime la date pour n'avoir que l'heure au format HH:MM
  const sunrise = daily.sunrise[0].slice(11, 16);
  const sunset = daily.sunset[0].slice(11, 16);

  return (
    <div className={styles.wrapper}>
      <MetricsCard
        title="Humidity"
        iconSrc="/icons/humidity.png"
        metric={humidity}
        unit="%"
      />

      <MetricsCard
        title="Wind speed"
        iconSrc="/icons/wind.png"
        metric={getWindSpeed(unitSystem, windspeed)}
        unit={unitSystem === "metric" ? "m/s" : "m/h"}
      />

      <MetricsCard
        title="Wind direction"
        iconSrc="/icons/compass.png"
        metric={degToCompass(winddirection)}
      />

      <MetricsCard
        title="Sunrise"
        iconSrc="/icons/sunrise.png"
        metric={sunrise}
      />

      <MetricsCard title="Sunset" iconSrc="/icons/sunset.png" metric={sunset} />
    </div>
  );
};
