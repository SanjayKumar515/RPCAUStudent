
import {
    ImageBackground,
} from 'react-native';

import { CustomHeader } from '../../../../components'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../../../../constant';



type PgPapersScreenNavigationType = NativeStackNavigationProp<
    HomeStackProps,
    'PgPapers'
>;
const PgPapers = () => {
    const navigation = useNavigation<PgPapersScreenNavigationType>();

    return (

        <ImageBackground
            source={ Images.img_dashboardBackground }
            style={ { flex: 1 } }
            resizeMode="cover"
        >
            <CustomHeader
                title="Pg Papers"
                onBack={ () => navigation.goBack() }

            />

        </ImageBackground>

    )
}

export default PgPapers