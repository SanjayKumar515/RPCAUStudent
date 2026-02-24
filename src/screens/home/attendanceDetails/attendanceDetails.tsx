import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { HomeStackProps } from '../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import {
  CustomHeader,
  SkeletonLoader,
  EmptyFlatList,
} from '../../../components';
import { UserService } from '../../../service';
import { Images, Colors, Icon } from '../../../constant';
import styles from './attendanceDetails.styles';
import _ from 'lodash';

type AttendanceDetailsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'AttendanceDetails'
>;

interface AttendanceMenuItemProps {
  title: any;
  count?: number;
  onPress?: () => void;
}

const AttendanceMenuItem: React.FC<AttendanceMenuItemProps> = ( {
  title,
  onPress,
} ) => (
  <TouchableOpacity
    style={ styles.menuItem }
    onPress={ onPress }
    activeOpacity={ 0.7 }
  >
    <View style={ styles.menuIconContainer }>
      <Image
        source={ Images.ic_subjectDetails }
        style={ styles.menuIcon }
        resizeMode="contain"
      />
    </View>
    <Text style={ styles.menuTitle }>{ title }</Text>
    <Icon family="MaterialIcons" name="arrow-forward-ios" size={ 16 } />
  </TouchableOpacity>
);

const AttendanceDetails = () => {
  const navigation = useNavigation<AttendanceDetailsScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const [ attendanceDetails, setAttendanceDetails ] = useState<any>( [] );
  const [ isLoading, setIsLoading ] = useState( false );

  const getAttendanceDetails = useCallback( async () => {
    const studentId = userData?.pk_stuid || userData?.user?.pk_stuid;
    if ( !studentId ) return;

    try {
      setIsLoading( true );

      const payload = {
        StoredProcedureName: 'FMS_Attendance_ForAll_CourseWise_new',
        Parameters: { fk_sid: studentId },
      };

      const response = await UserService.commonApiEndpoint(
        JSON.stringify( payload ),
      );

      setAttendanceDetails( response?.data?.Table ?? [] );
    } catch ( error ) {
      console.log( 'error:', error );
    } finally {
      setIsLoading( false );
    }
  }, [ userData ] );

  useEffect( () => {
    getAttendanceDetails();

  }, [ getAttendanceDetails ] );



  const groupedData = _.groupBy( attendanceDetails, 'SemesterOrderNo' );

  const groupsArrayWithKey = Object.entries( groupedData ).map(
    ( [ semesterName, subjects ] ) => ( {
      semesterName,
      subjects,
      totalSubjects: subjects.length,
    } ),
  );


  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Attendance Details"
        onBack={ () => navigation.goBack() }
      />
      <ScrollView style={ { flex: 1 } } showsVerticalScrollIndicator={ false }>
        { isLoading && (
          <View
            style={ {
              ...StyleSheet.absoluteFillObject,
              backgroundColor: Colors.PRIMARY[ 300 ],
              alignItems: 'center',
              zIndex: 10,
            } }
            pointerEvents="auto"
          >
            {
              <SkeletonLoader
                itemCount={ 2 }
                showButton={ false }
                showLabel={ false }
              />
            }
          </View>
        ) }
        <View style={ styles.menuSection }>
          <FlatList
            data={ groupsArrayWithKey }
            keyExtractor={ ( item, index ) => index.toString() }
            renderItem={ ( { item, index } ) => (
              <AttendanceMenuItem
                title={ item.semesterName || `Semester ${ index + 1 }` }
                onPress={ () =>
                  navigation.navigate( 'SemesterAttendanceDetails', {
                    item: item,
                  } )
                }
              />
            ) }
            scrollEnabled={ false }
            ListEmptyComponent={ <EmptyFlatList message={ 'No Attendance Details Available' } /> }
          />
        </View>
      </ScrollView>
    </ImageBackground>

  );
};

export default AttendanceDetails;
