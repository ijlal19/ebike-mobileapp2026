import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import Splash_Screen from './android/app/src/components/splash';
import App_Content from './android/app/src/components/appContent';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'dark-content' : 'dark-content'} backgroundColor={isDarkMode ? 'transparent' : 'transparent'} translucent={false} />
      {showSplash ? <Splash_Screen /> : <App_Content />}
    </SafeAreaProvider>
  );
}

export default App;