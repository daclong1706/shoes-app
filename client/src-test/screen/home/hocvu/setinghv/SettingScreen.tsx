import { View, Text } from 'react-native'
import React from 'react'
import appColor from '../../../../constant/appColor'
import { globalStyles } from '../../../../styles/globalStyle'
import { appInfor } from '../../../../constant/appInfor'
import { Setting2 } from 'iconsax-react-native'
import SpaceComponent from '../../../../components/SpaceComponent'
import TextComponent from '../../../../components/TextComponent'

const SettingScreen = () => {
  return (
    <View style= {globalStyles.container}>
    <View
    style = {{
    flex: 4, 
    backgroundColor: 
    appColor.pimary, 
    borderBottomEndRadius: 13,
    borderBottomStartRadius: 13,
    }}>
      <View style={{paddingHorizontal: 30}}>
       <SpaceComponent heigth={60}/>
       <View style = {{ flexDirection: 'row', alignItems: 'center'}}>
       <Setting2 variant='Bold' color= {appColor.white}/>
       <SpaceComponent width={10}/>
       <TextComponent text='Setting' title color= {appColor.white}/>
       </View>
      </View>
    </View>
    <View style = {{flex: 7, backgroundColor: appColor.white2, opacity: 0.06}}>
    </View>
    <View
      style = {{
        top: 130, 
        right: 39,
        position: 'absolute',
        width: appInfor.size.WIDTH *.8, 
        backgroundColor: appColor.white, 
        height: appInfor.size.HEIGHT * 0.75,
        borderRadius: 25,
        alignItems: 'center'
      }}>
        <View style = {{borderBottomWidth: 1, borderBottomColor: appColor.blue, backgroundColor: appColor.black, width:appInfor.size.WIDTH *.8 }}>

        </View>
        <View style = {{flex: 1}}>

        </View>
        <View style = {{flex: 1}}>

        </View>
    </View>
  </View>
  )
}

export default SettingScreen