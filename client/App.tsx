import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import {StripeProvider} from '@stripe/stripe-react-native';
import AppRouter from './src/navigators/AppRouter';
import store from './src/stores/store';
import Toast from 'react-native-toast-message';
import toastConfig from './src/constants/toastConfig';
import Zalo from './src/screens/zalo';

function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <StripeProvider publishableKey="pk_test_51QL13vBGzsBf3YySGgAaaRWqwvHrSywxpGgkBsmGppcMeIgYuceGfuTHZGS3Sjd45khUUryN5Lf56eYLkKkkPcSj00OWOtGlCk">
        <NavigationContainer>
          <StatusBar barStyle="light-content" backgroundColor="#000" />
          <AppRouter />
          <Toast config={toastConfig} />
        </NavigationContainer>
      </StripeProvider>
    </Provider>
    // <Zalo />
  );
}

export default App;

// import {StatusBar} from 'react-native';
// import React, {useEffect, useState} from 'react';
// import SplashScreen from './src-test/screen/SplashScreen';
// import AuthNavigator from './src-test/navigators/AuthNavigator';
// import {NavigationContainer} from '@react-navigation/native';

// const App = () => {
//   const [isShowSplash, setisShowSplash] = useState(true);
//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       setisShowSplash(false);
//     }, 3000);
//     return () => clearTimeout(timeout);
//   }, []);
//   return (
//     <>
//       <StatusBar
//         translucent
//         barStyle={'light-content'}
//         backgroundColor={'transparent'}
//       />
//       {isShowSplash ? (
//         <SplashScreen />
//       ) : (
//         <NavigationContainer>
//           <AuthNavigator />
//         </NavigationContainer>
//       )}
//     </>
//   );
// };

// export default App;
