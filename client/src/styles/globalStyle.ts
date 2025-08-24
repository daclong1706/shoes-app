import { StyleSheet } from "react-native";
import appColor from "../constant/appColor";
import { appInfor } from "../constant/appInfor";

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: appColor.white
    },
    text: {
        color: appColor.text,
        fontSize: 16, 
    },
    button: {
        backgroundColor: appColor.pimary,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        elevation :6
    },
    header:{
        flexDirection: 'row',
        backgroundColor: appColor.pimary,
        width: appInfor.size.WIDTH,
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 30
    }
})