import {
  ImageBackground,
} from 'react-native';
import React from 'react';
import { CustomHeader } from '../../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Images } from '../../../../constant';

type DepartmentsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'Departments'
>;
const Departments = () => {
  const navigation = useNavigation<DepartmentsScreenNavigationType>();

  const route = useRoute();
  const { item } = route.params as any;
  console.log( 'Item', item );

  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader title="Departments" onBack={ () => navigation.goBack() } />
    </ImageBackground>
  );
};

export default Departments;
