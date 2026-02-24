
import {
    ImageBackground,
} from 'react-native';
import React from 'react';
import { CustomHeader } from '../../../../components'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../../../../constant';



type LanguagePapersNavigationType = NativeStackNavigationProp<
    HomeStackProps,
    'LanguagePapers'
>;
const LanguagePapers = () => {
    const navigation = useNavigation<LanguagePapersNavigationType>();

    return (

        <ImageBackground
            source={ Images.img_dashboardBackground }
            style={ { flex: 1 } }
            resizeMode="cover"
        >
            <CustomHeader
                title="Language Papers"
                onBack={ () => navigation.goBack() }

            />

        </ImageBackground>

    )
}

export default LanguagePapers