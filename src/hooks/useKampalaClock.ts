import { useEffect, useState } from 'react';

function formatEastAfricaTime(timezone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function useKampalaClock(timezone = 'Africa/Kampala'): string {
  const [time, setTime] = useState<string>(() => formatEastAfricaTime(timezone));

  useEffect(() => {
    setTime(formatEastAfricaTime(timezone));
    const interval = window.setInterval(() => {
      setTime(formatEastAfricaTime(timezone));
    }, 30_000);

    return () => window.clearInterval(interval);
  }, [timezone]);

  return time;
}
