import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import {
  Home,
  Profile,
  BasicDetails,
  DownloadForms,
  DownloadResult,
  PreviousDegreeCourseDetail,
  PastEducationDetails
} from '../screens/index';
import { HomeStackProps } from '../@types';
import { DrawerContainer } from '../components';
import {
  StatusBar,
  StyleSheet,
} from 'react-native';

import {
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';

const Drawer = createDrawerNavigator<HomeStackProps>();
const DrawerStack = createStackNavigator();

const DrawerNavigator = () => {
  return (
    <LinearGradient
      colors={ [ '#176371', '#0f6c7c' ] }
      start={ { x: 0, y: 0 } }
      end={ { x: 1, y: 1 } }
      style={ { flex: 1 } }
    >
      <StatusBar
        backgroundColor="transparent"
        translucent={ true }
        barStyle={ 'light-content' }
      />
      <Drawer.Navigator
        drawerContent={ props => <DrawerContainer { ...props } /> }
        screenOptions={ {
          headerShown: false,
          drawerType: 'slide',
          overlayColor: 'transparent',
          sceneContainerStyle: { backgroundColor: 'transparent' },
          drawerStyle: { ...styles.drawerStyles },
        } }
      >
        {/* <Drawer.Screen name="TabNavigator" component={TabNavigator} /> */ }
        <DrawerStack.Screen name="Dashboard" component={ Home } />
        <DrawerStack.Screen name="Profile" component={ Profile } />
        <DrawerStack.Screen name="BasicDetails" component={ BasicDetails } />
        <DrawerStack.Screen name="DownloadResult" component={ DownloadResult } />
        <DrawerStack.Screen name="DownloadForms" component={ DownloadForms } />
        <DrawerStack.Screen
          name="PreviousDegreeCourseDetail"
          component={ PreviousDegreeCourseDetail }
        />
        <DrawerStack.Screen
          name="PastEducationDetails"
          component={ PastEducationDetails }
        />
      </Drawer.Navigator>
    </LinearGradient>
  );
};

export default DrawerNavigator;
const styles = StyleSheet.create( {
  drawerStyles: {
    width: wp( 70 ),
    backgroundColor: 'transparent',
  },
  scenceStyles: {
    backgroundColor: 'transparent',
  },
} );
