import { View, ImageBackground } from 'react-native';

import { CustomHeader, TextView } from '../../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../../../../constant';

type PollResultScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'PollResult'
>;
const PollResult = () => {
  const navigation = useNavigation<PollResultScreenNavigationType>();

  return (

    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader title="Poll Result" onBack={ () => navigation.goBack() } />

      <View>
        <TextView>In Progress... </TextView>
      </View>
    </ImageBackground>

  );
};

export default PollResult;
