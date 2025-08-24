import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import HeaderComponent from '../../../../components/HeaderComponent'
import { globalStyles } from '../../../../styles/globalStyle'
import TextComponent from '../../../../components/TextComponent'
import appColor from '../../../../constant/appColor'
import { Add, FilterSearch, SearchNormal1 } from 'iconsax-react-native'
import ThongTinHV from '../hosohv/components/ThongTinHV'
import SpaceComponent from '../../../../components/SpaceComponent'
import ButtonCoponent from '../../../../components/ButtonCoponent'

const HoSoHocVienScreen = () => {
  return (
    <View style= {globalStyles.container}>
    <HeaderComponent type='back' title='Hồ Sơ Học Viên' suffix = {<SearchNormal1 size={18} color={appColor.white} height={90}/>}/>
    <View style = {{flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 60, paddingVertical: 20}}>
      <View style = {{ borderBottomWidth: 1, borderBottomColor: appColor.blue}}>
        <TextComponent text='Tất cả' size= {20} color={appColor.blue}/>
      </View>
      <View>
        <TextComponent text='Mã số học viên' size= {20}/>
      </View>
    </View>
    <View style = {{flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10}}>
      <View>
        <TextComponent text=' 15 sản phẩm' size= {20} />
      </View>
      <View>
       <FilterSearch color= {appColor.blue}/>
      </View>
    </View>
    <ScrollView style = {{flex: 2}}>
      <ThongTinHV name= {'Trần Minh Quân'} mssv='VE0001' onPress={()=>{}}/>
      <ThongTinHV name= {'Trần Minh Quân'} mssv='VE0001' onPress={()=>{}}/>
      <ThongTinHV name= {'Trần Minh Quân'} mssv='VE0001' onPress={()=>{}}/>
      <ThongTinHV name= {'Trần Minh Quân'} mssv='VE0001' onPress={()=>{}}/>
      <ThongTinHV name= {'Trần Minh Quân'} mssv='VE0001' onPress={()=>{}}/>
      <ThongTinHV name= {'Trần Minh Quân'} mssv='VE0001' onPress={()=>{}}/>
      <ThongTinHV name= {'Trần Minh Quân'} mssv='VE0001' onPress={()=>{}}/>
      <ThongTinHV name= {'Trần Minh Quân'} mssv='VE0001' onPress={()=>{}}/>
      <ThongTinHV name= {'Trần Minh Quân'} mssv='VE0001' onPress={()=>{}}/>
      <SpaceComponent heigth={20}/>
      <View style = {{flex: 2, justifyContent: 'center', alignItems: 'center'}}>
        <SpaceComponent heigth={30}/>
      </View>
    </ScrollView>
  </View>
  )
}

export default HoSoHocVienScreen