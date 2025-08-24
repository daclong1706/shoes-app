import { View, StyleProp, ViewStyle, TouchableOpacity } from 'react-native'
import React, { ReactNode } from 'react'
import { globalStyles } from '../styles/globalStyle'
import TextComponent from './TextComponent'
import appColor from '../constant/appColor'
import { ArrowSquareLeft, Setting } from 'iconsax-react-native'
import SpaceComponent from './SpaceComponent'


interface Props {
  suffix ?: ReactNode 
  title: string,
  type: 'back' | 'setting'
  styles?: StyleProp<ViewStyle>
  onPress ?: () => void
  height?: number 
}

const HeaderComponent = (props: Props) => {
  const { suffix, title, type, styles, onPress, height} = props
  return (
    <View style = {[globalStyles.header,{
        height: 90,
        elevation: 2,
        
    }, styles]}>
    {type === 'back' ?
      <TouchableOpacity onPress = {onPress}>
        <ArrowSquareLeft color={appColor.white} variant='Bold'/>
      </TouchableOpacity > 
    : <Setting/>
    }
    <SpaceComponent width={type === 'back' ? 50 : 10}/>
    <TextComponent text={title} color={appColor.white} title/>
    <SpaceComponent width={height ? height : 40}/>
    {suffix ?? suffix}
    
    </View>
  )
}

export default HeaderComponent