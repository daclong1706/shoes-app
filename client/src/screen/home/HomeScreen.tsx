import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { globalStyles } from '../../styles/globalStyle'
import appColor from '../../constant/appColor'
import SpaceComponent from '../../components/SpaceComponent'
import { Edit, HambergerMenu, NotificationBing, Profile2User, SearchNormal, SearchNormal1, Smallcaps, UserSquare, } from 'iconsax-react-native'
import InputComponent from '../../components/InputComponent'
import { appInfor } from '../../constant/appInfor'
import TextComponent from '../../components/TextComponent'


const HomeScreen = () => {
  const [Search, setSearch] = useState('');
  return (
      <View style = {[globalStyles.container, {backgroundColor: appColor.gray2, alignItems: 'center'}]}>
        <View style={[globalStyles.header,{height: 100}]}>
          <HambergerMenu size={38} color={appColor.white}/>
          <SpaceComponent width={20}/>
          <InputComponent value={Search} 
          onChange={(val) => setSearch(val)}
          icon = {<SearchNormal1 size={18}/>}
          styles= {
            {
              width: 210,
              paddingHorizontal: 10,
              height: 40,
              borderRadius: 10,
            }
          }
          placehoder='Tìm Kiếm'
          />
          <SpaceComponent width={30}/>
          <TouchableOpacity>
            <UserSquare color={appColor.white} variant="Bold"/>
          </TouchableOpacity>
          <SpaceComponent width={10}/>
          <TouchableOpacity>
            <NotificationBing color={appColor.white} variant="Bold"/>
          </TouchableOpacity>
        </View>
        <SpaceComponent heigth={30}/>
        <View style = {[{flex: 1, flexDirection: 'row'}, styles.conatiner]}>
          <View style = {[{flex: 1}, styles.center]}>
              <TextComponent text={'Họ và tên'}/>
              <TextComponent text={'Trần Minh Quân'}/>
          </View>
          <View style = {[{flex: 1, borderLeftWidth: 1, borderColor: appColor.blue},styles.center]}>
            <TextComponent text={'Mã giảng viên'}/>
            <TextComponent text={'VT000001'}/>
          </View>
        </View>
        <SpaceComponent heigth={30}/>
        <View style = {{flex: 3}}>
          <View style= {[{flex: 0.5, paddingHorizontal: 30, paddingVertical: 30}, styles.conatiner]}>
              <TextComponent text='Thông Tin Cơ Bản'/>
              <View style = {styles.row}>
                <View style = {styles.colum}>
                  <TouchableOpacity style = {styles.center}>
                  <UserSquare size={50}/>
                  <TextComponent text='Hồ Sơ' size={13}/>
                  </TouchableOpacity>
                </View>
                <View style = {styles.colum}>
                  <TouchableOpacity style = {styles.center}>
                    <Profile2User size={50}/>
                    <TextComponent text='Danh Sách'  size={13}/>
                  </TouchableOpacity>
                </View>
                <View style = {styles.colum}>
                  <TouchableOpacity style = {styles.center}>
                    <Edit size={50}/>
                    <TextComponent text='Chỉnh Sửa'  size={13}/>
                  </TouchableOpacity>
                </View>
              </View>
          </View>
        </View>
      </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  conatiner: {
    width: appInfor.size.WIDTH * 0.9, backgroundColor: appColor.white,
    borderRadius: 20,
  },

  row: {
    marginVertical: 30,
    flexDirection: 'row',
    justifyContent:'space-around'
  },
  colum: {
    width: 80,
    height: 70
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  }
})