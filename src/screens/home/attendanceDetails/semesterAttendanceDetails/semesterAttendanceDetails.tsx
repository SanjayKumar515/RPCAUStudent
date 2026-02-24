import React from 'react';
import {
  View,
  FlatList,
  ImageBackground,
  ScrollView,
} from 'react-native';
import styles from './semesterAttendanceDetails.styles';
import { HomeStackProps } from '../../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  CustomHeader,
  EmptyFlatList,
  FloatingText,
  Label,
} from '../../../../components';
import { Images } from '../../../../constant';
import {
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

type SemesterAttendanceDetailsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'SemesterAttendanceDetails'
>;

const SemesterAttendanceDetails = ( { route }: { route: any } ) => {
  const navigation =
    useNavigation<SemesterAttendanceDetailsScreenNavigationType>();
  const { item } = route.params;



  const arrayData = Object.entries( item ).map( ( [ key, value ] ) => ( {
    semesterName: key,
    subjects: value,
  } ) );
  const subjectsWithAttendanceDetails = arrayData[ 1 ]?.subjects;


  const renderAttendanceDetails = ( { item }: { item: any } ) => {
    return (
      <View style={ styles.qualificationCard }>
        <FloatingText
          value={ item.SubName }
          label="Course Name"
          iconType="MaterialCommunityIcons"
          iconName="book-open-variant"
          multiline={ true }
        />

        <View style={ styles.textBody }>
          <FloatingText
            value={ item.code }
            label="Course Code"
            iconType={ 'AntDesign' }
            iconName={ 'pay-circle-o1' }
          />

          <FloatingText
            value={ item?.DateUpto_ }
            label={ 'Attendance Date Upto' }
            iconType="Ionicons"
            iconName="calendar-outline"
          />
        </View>

        <View style={ styles.textBody }>
          <FloatingText
            value={ item.TotalL }
            label="Total Lecture"
            iconType={ 'Octicons' }
            iconName={ 'number' }
          />

          <FloatingText
            value={ item?.Attend }
            label={ 'Present' }
            iconType="Ionicons"
            iconName="hand-left-outline"
          />
        </View>
        <View style={ styles.textBody }>
          <FloatingText
            value={ item.AbsentL }
            label="Absent"
            iconType="Feather"
            iconName="alert-triangle"
          />

          <FloatingText
            value={ item?.Percentage }
            label={ 'Attendance (%)' }
            iconType="Feather"
            iconName="percent"
          />
        </View>
      </View>
    );
  };




  return (
    <ImageBackground
      style={ { flex: 1 } }
      source={ Images.img_dashboardBackground }
    >
      <View style={ styles.container }>
        {/* Header */ }
        <CustomHeader
          title="Attendance Details"
          onBack={ () => navigation.goBack() }
        />
        <ScrollView style={ { flex: 1 } } showsVerticalScrollIndicator={ false }>
          <View style={ styles.semesterNameContainer }>
            { item?.semesterName && <Label text={ item?.semesterName } /> }
          </View>

          <FlatList
            data={ subjectsWithAttendanceDetails as any[] }
            renderItem={ renderAttendanceDetails }
            keyExtractor={ ( index ) => index.toString() }
            ListEmptyComponent={ <EmptyFlatList message={ 'No Attendance Details Available' } /> }
            showsVerticalScrollIndicator={ false }
            scrollEnabled={ false }
            contentContainerStyle={ { paddingBottom: hp( 5 ) } }
          />
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

export default SemesterAttendanceDetails;
