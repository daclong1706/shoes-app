import { View, Text, StyleProp, TextStyle, TouchableOpacity } from 'react-native'
import React from 'react'
import { Note } from 'iconsax-react-native'
import appColor from '../../../../../constant/appColor'
import TextComponent from '../../../../../components/TextComponent'

interface Props {
    name: string,
    mssv: string,
    styles?: StyleProp<TextStyle>
    onPress : () => void 
}

const ThongTinHV = (props: Props) => {
    const {name, mssv, styles, onPress} = props
  return (
    <TouchableOpacity onPress={onPress}>
      <View style = {{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: appColor.gray, alignItems: 'center'}}>
        <Note color={appColor.pimary} variant='Bold' size={100}/>
        <View>
            <TextComponent text={`Họ tên: ${name}`}/>
            <TextComponent text={`Mã số: ${mssv}`}/>
        </View>
       
       </View>
    </TouchableOpacity>
  )
}

export default ThongTinHV