import { useState, useEffect } from "react";

import { MainCard } from "../components/MainCard";
import { ContentBox } from "../components/ContentBox";
import { Header } from "../components/Header";
import { DateAndTime } from "../components/DateAndTime";
import { MetricsBox } from "../components/MetricsBox";
import { UnitSwitch } from "../components/UnitSwitch";
import { LoadingScreen } from "../components/LoadingScreen";

import styles from "../styles/Home.module.css";

export const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [unitSystem, setUnitSystem] = useState("metric");

  // A l'ouverture de l'application, on fetch les données météo et on les stocke dans le state
  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch("/api/data");
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        const data = await res.json();
        setWeatherData(data);
        console.log("Météo récupérée :", data);
      } catch (err) {
        console.error("Erreur lors du fetch météo :", err);
      }
    };

    // Fetch initial data
    getData();

    // Refresh toutes les heures
    const interval = setInterval(getData, 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const changeSystem = () =>
    unitSystem === "metric"
      ? setUnitSystem("imperial")
      : setUnitSystem("metric");

  if (!weatherData) return <LoadingScreen loadingMessage="Loading data..." />;

  return (
    <div className={styles.wrapper}>
      <MainCard
        city={weatherData.city}
        country={weatherData.country}
        weatherData={weatherData}
        unitSystem={unitSystem}
        iconName={weatherData.icon}
      />
      <ContentBox>
        <Header>
          <DateAndTime weatherData={weatherData} unitSystem={unitSystem} />
        </Header>
        <MetricsBox weatherData={weatherData} unitSystem={unitSystem} />
        <UnitSwitch onClick={changeSystem} unitSystem={unitSystem} />
      </ContentBox>
    </div>
  );
};

export default App;
