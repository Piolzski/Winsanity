import { useEffect, useState } from 'react';

import { DAILY_MESSAGES } from '@/constants/dailyMessages';

// 1. Select a message based on the current date

function getDailyMessage(): string {

  const today = new Date();

  const dayNumber = Math.floor(
    Date.UTC(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    ) / 86400000
  );

  const messageIndex =
    dayNumber % DAILY_MESSAGES.length;

  return (
    DAILY_MESSAGES[messageIndex] ??
    'Take today at your own pace.'
  );

}

// 2. Daily message custom hook

export function useDailyMessage(): string {

  const [message, setMessage] = useState<string>(
    getDailyMessage
  );

  // 3. Check for calendar date changes

  useEffect(() => {

    const interval = setInterval(() => {

      setMessage(getDailyMessage());

    }, 60000);

    return () => clearInterval(interval);

  }, []);

  // 4. Return the daily message

  return message;

}