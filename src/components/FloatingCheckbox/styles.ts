import { StyleSheet } from 'react-native';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

import { Colors, Fonts } from '../../constant';

const styles = StyleSheet.create( {
    container: {
        marginLeft: hp( 1 ),
        marginTop: hp( 1 ),
        marginRight: hp( 2 ),
    },
    textView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: hp( 0.5 ),
        paddingBottom: 5,
        justifyContent: 'space-between',
    },
    textValue: {
        color: Colors.PRIMARY[ 400 ],
        marginTop: hp( 0.1 ),
        maxWidth: wp( 75 ),
        fontFamily: Fonts.Medium,
        fontSize: 12,
    },
    labelContainer: {
        paddingHorizontal: hp( 1 ),
    },
    label: {
        color: Colors.PRIMARY[ 100 ],
        fontFamily: Fonts.Bold,
        fontSize: 12,
    },
    infoIcon: {
        right: 0,
        top: 1,
    },
} );

export default styles;
