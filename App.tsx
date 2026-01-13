/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import type {PropsWithChildren} from 'react';
import {
  LayoutChangeEvent,
  SafeAreaView,
  StatusBar,
  Text,
  useColorScheme,
  View,
  StyleSheet,
} from 'react-native';



function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? 'black' : 'white',
  };

  const onLayout = (e: LayoutChangeEvent, viewName: String) =>{
    const {layout} = e.nativeEvent;
    console.log(viewName, layout);
  }

  return (
    <SafeAreaView onLayout={(evt)=>onLayout(evt, 'safe area view')} style={[backgroundStyle, styles.safe]}>
      <StatusBar onLayout={(e)=>onLayout(e, 'status bar')}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <View onLayout={(e)=>onLayout(e, 'container')} style={styles.container}>
        <View onLayout={(e)=>onLayout(e, 'item 1')} style={[{backgroundColor: 'blue'}, styles.item]}>
        <View onLayout={(e)=>onLayout(e, 'rounded rect 1')} style={styles.rect} />
        </View>
        <View onLayout={(e)=>onLayout(e, 'item 2')} style={[{backgroundColor: 'red'}, styles.item]}>
          <View onLayout={(e)=>onLayout(e, 'rounded rect 2')} style={styles.rect} />
        </View>
        <View onLayout={(e)=>onLayout(e, 'item 3')} style={[{backgroundColor: 'green'}, styles.item]}>
        <View onLayout={(e)=>onLayout(e, 'rounded rect 3')} style={styles.rect} />
          </View>
      </View>
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{
    flex: 1
  },
  container: {
    flexDirection: 'column',
    flex: 1,
    zIndex: -1,
  },
  item:{
    flex: 1,
    zIndex: 2,
    justifyContent: 'center',
    alignItems: 'center'
    // flexBasis: 100
  },
  rect:{
    width: 100,
    height: 100,
    borderRadius:10,
    backgroundColor: 'yellow'
  }
});

console.log(styles);
console.log(styles.item)

export default App;
