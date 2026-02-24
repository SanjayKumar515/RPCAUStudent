import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Colors, Typography } from "../../constant";

const styles = StyleSheet.create( {
    container: {
        borderRadius: 5,
        backgroundColor: 'transparent',
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: hp( 1 ),
        borderBottomWidth: 0.5,
        width: wp( 70 ),
    },
    input: {
        marginTop: hp( 1.2 ),
        color: Colors.PRIMARY[ 100 ],
        ...Typography.BodyMedium14,
        paddingHorizontal: wp( 9 ),
    },
    labelContainer: {
        position: 'absolute',
        paddingHorizontal: hp( 5 ),
        paddingVertical: hp( 1.3 )

    },
    label: {
        color: Colors.PRIMARY[ 100 ],
        ...Typography.BodyBold13,
    },
    error: {
        marginTop: hp( 0.5 ),
        marginLeft: wp( 1 ),
        color: Colors.ERROR[ 100 ],
        maxWidth: wp( 90 ),
        ...Typography.BodyRegular12,
    },
    secureBtn: {
        position: 'absolute',
        right: 15,
        top: hp( 4 ),
        height: wp( 5 ),
        width: wp( 5 ),
    },
    eyeStyle: {
        height: wp( 5 ),
        width: wp( 5 ),
        tintColor: Colors.PRIMARY[ 100 ],
        resizeMode: 'contain',
    },
    lefticon: {
        width: hp( 2 ),
        height: hp( .6 ),
        left: hp( 1 ),
        top: hp( 2.1 ),
    },
    floatlabelcontainer: {
        flexDirection: 'row',
        width: wp( 45 ),
    }
} );

export default styles;
