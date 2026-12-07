/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { useState } from 'react';
import { StatusBar, StyleSheet, Text, useColorScheme, View ,Button} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';


function Header(props:{title:string}){
  return(
    <View>
      <Text>{props.title}</Text>
    </View>
  )
}

function Counter(){
  const[balance,setBalance]=useState(1000);
  return(
    <View style={styles.container}>
      <Text style={{justifyContent:"center",textAlign:"center"}}>{balance}</Text>
      <Button  title='Increase' onPress={()=>setBalance(balance+500)} ></Button>
    </View>
  )
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      
      <Counter></Counter>
    </SafeAreaProvider>
  );
}



// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();

//   return (
//     <View style={styles.container}>
//       <NewAppScreen
//         templateFileName="App.tsx"
//         safeAreaInsets={safeAreaInsets}
//       />  
//     </View>
//   );
// }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent:"center"
  },
});

export default App;
