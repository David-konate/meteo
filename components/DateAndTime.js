import styles from "./DateAndTime.module.css";

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const DateAndTime = ({ weatherData }) => {
  const now = new Date();
  const weekday = WEEKDAYS[now.getDay()];
  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={styles.wrapper}>
      <h2>{`${weekday}, ${time}`}</h2>
    </div>
  );
};
