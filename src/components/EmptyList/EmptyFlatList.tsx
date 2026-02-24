import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import LottieView from 'lottie-react-native';
import TextView from '../TextView/textView';
import { Colors, Fonts } from '../../constant';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

interface Props {
    message?: string;
    image?: any;
    onPressButton?: () => void;
    buttonText?: string;
}

const EmptyFlatList: React.FC<Props> = ( {
    message = 'No Items Available',
    image,
    onPressButton,
    buttonText,
} ) => {
    const lottieSource = require( '../../assets/lottiesIcon/No-Data.json' );

    return (
        <View style={ styles.container }>
            { image ? (
                <Image source={ image } style={ styles.image } resizeMode="contain" />
            ) : (
                <LottieView
                    source={ lottieSource }
                    autoPlay
                    loop
                    style={ styles.lottie }
                />
            ) }

            <TextView style={ styles.message }>{ message }</TextView>

            { onPressButton && buttonText && (
                <TouchableOpacity style={ styles.button } onPress={ onPressButton } activeOpacity={ 0.7 }>
                    <TextView style={ styles.buttonText }>{ buttonText }</TextView>
                </TouchableOpacity>
            ) }
        </View>
    );
};

const styles = StyleSheet.create( {
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 40,
        width: wp( 93 )
    },
    image: {
        width: 120,
        height: 120,
        marginBottom: 12,
        tintColor: Colors.PRIMARY[ 400 ],
    },
    lottie: {
        width: 180,
        height: 180,
        marginBottom: 8,
    },
    message: {
        textAlign: 'center',
        marginBottom: 8,
        color: Colors.PRIMARY[ 400 ],
        fontFamily: Fonts.Bold,
        fontSize: 14,
    },
    button: {
        marginTop: 8,
        backgroundColor: Colors.PRIMARY[ 500 ],
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 6,
    },
    buttonText: {
        color: '#fff',
        fontFamily: Fonts.Bold,
        fontSize: 14,
    },
} );

export default EmptyFlatList;
