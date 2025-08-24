import { View,TextInput, StyleProp, ViewProps, ViewStyle } from 'react-native'
import React, { ReactNode, useState } from 'react'
import { globalStyles } from '../styles/globalStyle';
import appColor from '../constant/appColor';
import { Icon } from 'iconsax-react';


interface Props {
    value: string;
    icon ?: ReactNode,
    styles?: StyleProp<ViewStyle>
    type?: 'auth' | 'input'
    isPassWord ?: boolean
    onChange : (val: string) => void
    placehoder ?: string 
    Styletextinput?: StyleProp<ViewStyle>

}
const InputComponent = (props: Props) => {
    const {value, styles, type, isPassWord,icon, onChange, placehoder, Styletextinput} = props
    return (
        <View
            style= {[globalStyles.button,
                {
                    backgroundColor: appColor.white,
                    borderWidth: 1,
                    borderColor: type === 'auth' ? appColor.gray : appColor.blue, 
                    flexDirection: 'row',
                    alignItems: 'center'
                },
                styles
            ]}>
        {icon ?? icon}
        <TextInput 
            style = {[{
                flex: 1,
                paddingHorizontal: 14,
            }, Styletextinput]}
            value = {value}
            onChangeText={val => onChange(val)}
            secureTextEntry = {isPassWord}
            placeholder={placehoder ? placehoder : ''}
            />
        </View>
    )
}

export default InputComponent