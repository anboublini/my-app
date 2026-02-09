import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import DateWheel from './DateWheel.tsx';
import DatePickerPOC from './DatePickerPOC.tsx';

function App() {

  return (
    <SafeAreaProvider>
      {/*<DateWheel />*/}
      <DatePickerPOC />
    </SafeAreaProvider>
  );
}

export default App;
