import {View, Text, Image, ImageBackground} from 'react-native';
import React from 'react';
import {appInfo} from '../constants/appInfos';
import {appColors} from '../constants/appColor';
import {RowComponent} from '../components';
import FontAwesome from 'react-native-vector-icons/Feather';

const Zalo = () => {
  return (
    <View>
      <Image
        source={require('../assets/images/zalo.jpg')}
        style={{
          width: appInfo.sizes.WIDTH,
          height: appInfo.sizes.HEIGHT,
          resizeMode: 'cover',
        }}
      />
      <View
        style={{
          // paddingHorizontal: 20,
          // paddingVertical: 15,
          position: 'absolute',
          top: 50,
          marginHorizontal: 12,
          width: '94%',
          height: appInfo.sizes.HEIGHT * 0.86,
          // flexDirection: 'row',
          // justifyContent: 'flex-start',
          // alignItems: 'flex-start',
          // backgroundColor: 'white',
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: '#B5B8BE',
              borderRadius: 12,
              paddingHorizontal: 8,
              paddingVertical: 1,
              marginTop: 12,
              marginBottom: 12,
            }}>
            <Text style={{fontSize: 10, color: 'white'}}>15:49 14/12/2024</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            right: 0,
          }}>
          <View
            style={{
              padding: 8,
              backgroundColor: '#D4F0FF',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: appColors.grayLight,
              maxWidth: 300,
            }}>
            <Text style={{color: 'black'}}>
              Dạ em chào thầy, em là Nguyễn Đắc Long -{' '}
              <Text style={{textDecorationLine: 'underline', color: '#2793F1'}}>
                48.01.104.080
              </Text>{' '}
              hiện tại em đang học lớp học phần Trí tuệ nhân tạo sáng thứ 7, do
              thứ 7 em có việc bận nên thầy có thể cho em xin báo cáo sang một
              ngày khác được không ạ
            </Text>
            <Text style={{fontSize: 10}}>15:49</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: '#B5B8BE',
              borderRadius: 12,
              paddingHorizontal: 8,
              paddingVertical: 1,
              marginVertical: 12,
            }}>
            <Text style={{fontSize: 10, color: 'white'}}>10:32 18/12/2024</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            right: 0,
          }}>
          <View
            style={{
              padding: 8,
              backgroundColor: '#D4F0FF',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: appColors.grayLight,
              maxWidth: 300,
            }}>
            <Text style={{color: 'black'}}>
              Thầy ơi, thầy phản hồi giúp em được không ạ
            </Text>
            <Text style={{fontSize: 10}}>10:32</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: '#B5B8BE',
              borderRadius: 12,
              paddingHorizontal: 8,
              paddingVertical: 1,
              marginVertical: 12,
            }}>
            <Text style={{fontSize: 10, color: 'white'}}>09:47 19/12/2024</Text>
          </View>
        </View>

        <View style={{flexDirection: 'row', justifyContent: 'flex-start'}}>
          <Image
            source={require('../assets/images/moon.jpg')}
            style={{
              width: 30,
              height: 30,
              resizeMode: 'cover',
              borderRadius: 20,
              marginRight: 6,
            }}
          />
          <View
            style={{
              padding: 8,
              backgroundColor: 'white',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: appColors.grayLight,
              maxWidth: 285,
              marginBottom: 4,
            }}>
            <RowComponent>
              <Text style={{color: 'black'}}>
                Bữa giờ thầy đi công tác nên quên không phản hồi em ngày mai
                thầy mới về
              </Text>
            </RowComponent>
          </View>
        </View>

        <View style={{flexDirection: 'row', justifyContent: 'flex-start'}}>
          <Image
            source={require('../assets/images/moon.jpg')}
            style={{
              width: 30,
              height: 30,
              resizeMode: 'cover',
              borderRadius: 20,
              marginRight: 6,
            }}
          />
          <View
            style={{
              padding: 8,
              backgroundColor: 'white',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: appColors.grayLight,
              maxWidth: 285,
              marginBottom: 10,
            }}>
            <Text style={{color: 'black'}}>
              Chủ nhật thầy có ở trên trường nên em có thể nên báo cáo cho thầy
              cũng được
            </Text>
            <Text style={{fontSize: 10}}>09:48</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            right: 0,
          }}>
          <View
            style={{
              padding: 8,
              backgroundColor: '#D4F0FF',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: appColors.grayLight,
              maxWidth: 300,
              marginBottom: 10,
            }}>
            <Text style={{color: 'black'}}>
              Dạ hôm đó em cũng bận luôn thầy ơi
            </Text>
            <Text style={{fontSize: 10}}>09:49</Text>
          </View>
        </View>

        <View style={{flexDirection: 'row', justifyContent: 'flex-start'}}>
          <Image
            source={require('../assets/images/moon.jpg')}
            style={{
              width: 30,
              height: 30,
              resizeMode: 'cover',
              borderRadius: 20,
              marginRight: 6,
            }}
          />
          <View
            style={{
              padding: 8,
              backgroundColor: 'white',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: appColors.grayLight,
              maxWidth: 285,
              marginBottom: 10,
            }}>
            <Text style={{color: 'black'}}>
              Nếu vậy thì em ráng sắp xếp lại đi, tối ngày 22/12 là thầy phải
              nhập điểm hết cho tụi em rồi
            </Text>
            <Text style={{fontSize: 10}}>09:51</Text>
          </View>
        </View>
      </View>
      <View
        style={{
          // paddingHorizontal: 20,
          // paddingVertical: 15,
          position: 'absolute',
          bottom: 65,
          right: 0,
          marginHorizontal: 12,
          paddingHorizontal: 6,
          paddingVertical: 6,

          // flexDirection: 'row',
          // justifyContent: 'flex-start',
          // alignItems: 'flex-start',
          backgroundColor: 'white',
          borderRadius: 50,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.25,
          shadowRadius: 8,
          elevation: 6,
        }}>
        <FontAwesome name="chevrons-down" size={24} color="#777777" />
      </View>

      <View
        style={{
          // paddingHorizontal: 20,
          // paddingVertical: 15,
          position: 'absolute',
          bottom: 192,
          right: 8,
          marginHorizontal: 12,
          paddingHorizontal: 6,
          paddingVertical: 6,
          width: 30,
          height: 30,

          // flexDirection: 'row',
          // justifyContent: 'flex-start',
          // alignItems: 'flex-start',
          backgroundColor: 'rgba(255,255,255,0.6)',
          borderRadius: 50,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.25,
          shadowRadius: 8,
          elevation: 6,
        }}>
        <Image
          source={require('../assets/images/heart.jpg')}
          style={{
            width: 18,
            height: 18,
            resizeMode: 'center',
          }}
        />
      </View>
    </View>
  );
};

export default Zalo;
