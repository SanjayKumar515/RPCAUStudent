import { StyleSheet } from "react-native";
import {Colors,Typography} from '../../constant'


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        //width:wp(90),
        justifyContent: 'flex-start',
    },
    checkBoxImageView: {
        width: 24,
        height: 24
    },
    title: {
        left:10,
       color:Colors.PRIMARY[100],
        ...Typography.H5Medium15,
    },

});

export default styles;