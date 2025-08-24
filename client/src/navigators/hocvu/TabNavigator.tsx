import React, { ReactNode } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { HomeScreen, SettingScreen} from '../../screen'
import DanhSachNavigator from './DanhSachNavigator';
import HoSoNavigator from './HoSoNavigator';
import appColor from '../../constant/appColor';
import { Element3, Home2, Profile2User, Setting2, UserSquare } from 'iconsax-react-native';

const TabNavigator = () => {
    const Tab = createBottomTabNavigator();
    return (
      <Tab.Navigator
        screenOptions={({route}) => ({
            headerShown: false,
            tabBarStyle: {
                borderTopWidth: 1,
                height: 60,
                justifyContent: 'center',
                alignItems: 'center',
                paddingTop: 10
            },
            tabBarIcon:({focused, color, size}) => {
              let icon: ReactNode;
              color = focused ? appColor.blue : appColor.black
              switch (route.name) {
                  case 'HomeScreen':
                  icon =  focused ? <Home2 size="32" color={appColor.pimary} variant="Bold"/> : <Home2 size="32" color={appColor.black} variant="Linear"/>
                  break;
              }
              switch (route.name) {
                  case 'HoSoNavigator':
                  icon =  focused ? <UserSquare size="32" color={appColor.pimary} variant="Bold" /> : <UserSquare size="32" color={appColor.black} variant="Linear"/> 
                  break;
              }
              switch (route.name) {
                  case 'DanhSachNavigator':
                  icon =  focused ? <Profile2User size="32" color={appColor.pimary} variant="Bold" /> : <Profile2User size="32" color={appColor.black} variant="Linear"/> 
                  break;
              }
              switch (route.name) {
                case 'SettingNavigator':
                icon =  focused ? <Setting2 size="32" color={appColor.pimary} variant="Bold" /> : <Setting2 size="32" color={appColor.black} variant="Linear"/> 
                break;
            }
              return icon;
          },
        })}
      >
      <Tab.Screen name='HomeScreen' component={HomeScreen} options={{
        title:''
      }}/> 
      <Tab.Screen name='HoSoNavigator' component={HoSoNavigator} options={{
        title:''
      }}/>
      <Tab.Screen name='DanhSachNavigator' component={DanhSachNavigator} options={{
        title:''
      }}/>
      <Tab.Screen name='SettingNavigator' component={SettingScreen} options={{
        title:''
      }}/>
      </Tab.Navigator>
  )
}

export default TabNavigator