import { View, ImageBackground } from 'react-native';

import { CustomHeader, TextView } from '../../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../../../../constant';

type ViewGrievanceScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'ViewGrievance'
>;
const ViewGrievance = () => {
  const navigation = useNavigation<ViewGrievanceScreenNavigationType>();

  return (
   
      <ImageBackground
        source={Images.img_dashboardBackground}
        style={{ flex: 1 }}
        resizeMode="cover"
      >
        <CustomHeader
          title="View Grievance"
          onBack={() => navigation.goBack()}
        />

        <View>
          <TextView>In Progress... </TextView>
        </View>
      </ImageBackground>
  
  );
};

export default ViewGrievance;
