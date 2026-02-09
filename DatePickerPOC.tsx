import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import DatePicker from 'react-native-date-picker';

export default function DatePickerPOC() {
  const [date1, setDate1] = useState(new Date());
  const [date2, setDate2] = useState(new Date());
  const [date3, setDate3] = useState(new Date());
  const [date4, setDate4] = useState(new Date());

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      {/* Default */}
      <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
        1. Default Native (Light)
      </Text>
      <DatePicker mode="datetime" date={date1} onDateChange={setDate1} />

      {/* Dark Theme */}
      <Text style={{ fontWeight: 'bold', marginVertical: 20 }}>
        2. Dark Theme
      </Text>
      <View style={{ backgroundColor: '#222', padding: 10 }}>
        <DatePicker
          mode="datetime"
          date={date2}
          onDateChange={setDate2}
          theme="dark"
        />
      </View>

      {/* 30-Minute Slots */}
      <Text style={{ fontWeight: 'bold', marginVertical: 20 }}>
        3. 30-Minute Intervals
      </Text>
      <DatePicker
        mode="datetime"
        date={date3}
        onDateChange={setDate3}
        minuteInterval={30}
      />

      {/* Restricted Range */}
      <Text style={{ fontWeight: 'bold', marginVertical: 20 }}>
        4. Restricted to Future Dates
      </Text>
      <DatePicker
        mode="datetime"
        date={date4}
        onDateChange={setDate4}
        minimumDate={new Date()}
      />
    </ScrollView>
  );
}
