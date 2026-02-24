import { StyleSheet } from 'react-native';
import {
    heightPercentageToDP as hp, widthPercentageToDP as wp
} from 'react-native-responsive-screen';
import { Colors, Fonts } from '../../../../constant';


const styles = StyleSheet.create( {
    container: { flex: 1, backgroundColor: Colors.PRIMARY[ 200 ] },
    background: { flex: 1 },
    overlay: {
        flex: 1,
        padding: 20,
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.SECONDARY[ 200 ],
    },
    currentContainer: {
        alignItems: 'center',
        marginTop: 40
    },
    cityText: {
        fontSize: 20,
        color: '#fff',
        marginBottom: 8,
        fontFamily: Fonts.SemiBold
    },
    tempText: {
        fontSize: 64,
        color: '#fff',
        fontFamily: Fonts.Bold
    },
    descText: {
        fontSize: 20,
        color: '#fff',
        marginVertical: 8,
        fontFamily: Fonts.SemiBold
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '80%',
        marginTop: 15,
    },
    forecastTitle: {
        color: '#fff',
        fontSize: 18,
        marginLeft: 20,
        marginBottom: 10,
        fontFamily: Fonts.SemiBold
    },
    card: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        padding: 15,
        marginHorizontal: 8,
        borderRadius: 12,
        alignItems: 'center',
        width: 100,
    },
    dayText: {
        color: '#fff',
        fontSize: 16,
        marginBottom: 5,
        fontFamily: Fonts.Medium
    },
    tempRange: {
        color: '#fff',
        fontSize: 14,
        marginTop: 5,
        fontFamily: Fonts.Medium
    },
} );

export default styles; 