import config from "../../config.json";

//tableau de correspondance entre les codes météo d'Open-Meteo et les icônes
const weatherIconMap = [
  { min: 0, max: 0, day: "01d", night: "01n" },
  { min: 1, max: 2, day: "02d", night: "02n" },
  { min: 3, max: 3, icon: "04d" },
  { min: 45, max: 49, icon: "50d" },
  { min: 51, max: 59, icon: "09d" },
  { min: 61, max: 69, icon: "10d" },
  { min: 71, max: 79, icon: "13d" },
  { min: 80, max: 82, icon: "09d" },
  { min: 85, max: 86, icon: "13d" },
  { min: 95, max: 99, icon: "11d" },
];

// Fonction pour trouver l'icône correspondante au code météo
const getIconFromWeatherCode = (code, isDay) => {
  let match = undefined;

  for (let i = 0; i < weatherIconMap.length; i++) {
    const range = weatherIconMap[i];

    // On vérifie si le code météo est dans la plage min/max
    if (code >= range.min && code <= range.max) {
      match = range;
      break;
    }
  }

  if (!match) return "01d";

  if (match.day && match.night) {
    if (isDay) {
      return match.day;
    } else {
      return match.night;
    }
  }

  return match.icon;
};

export default async function handler(req, res) {
  const { latitude, longitude, city, country } = config;

  try {
    // Fetch météo depuis Open-Meteo
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m,apparent_temperature&daily=sunrise,sunset&timezone=auto`,
    );

    if (!response.ok) {
      return res
        .status(500)
        .json({ message: "Erreur lors de la récupération météo" });
    }

    const meteoData = await response.json();
    // Trouver l'icône correspondante au code météo
    const icon = getIconFromWeatherCode(
      meteoData.current_weather.weathercode,
      meteoData.current_weather.is_day,
    );

    res.status(200).json({
      city,
      country,
      icon,
      current_weather: meteoData.current_weather,
      hourly: meteoData.hourly,
      daily: meteoData.daily,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
}
