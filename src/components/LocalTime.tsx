import { useEffect, useState } from "react";

const format = () =>
  new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" });

/** Current time in Depok, so visitors know when to expect a reply. */
const LocalTime = () => {
  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 10_000);
    return () => clearInterval(id);
  }, []);

  return <time>{time} WIB</time>;
};

export default LocalTime;
