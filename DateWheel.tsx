import React, { useState } from 'react';
import { View } from 'react-native';
import DatePicker from 'react-native-date-picker';

export default function DateWheel() {
  const [date, setDate] = useState<Date>(new Date());

  return (
    <View>
      <DatePicker
        mode="datetime"
        date={date}
        onDateChange={(selectedDate: Date) => setDate(selectedDate)}
        minuteInterval={30}
      />
    </View>
  );
}
