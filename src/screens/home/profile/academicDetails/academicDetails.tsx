import {
  View,
  ImageBackground,
  FlatList,
  ScrollView,
} from 'react-native';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { CommonAlertModal, CustomHeader, EmptyFlatList, FloatingText } from '../../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Colors, Images } from '../../../../constant';
import { UserData, UserDataContext } from '../../../../context/userDataContext';
import { UserService } from '../../../../service';
import styles from './academicDetails.styles';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

type AcademicDetailsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'AcademicDetails'
>;
const AcademicDetails = () => {
  const navigation = useNavigation<AcademicDetailsScreenNavigationType>();
  const [ academicDetails, setAcademicDetails ] = useState<any>( null );
  const [ isLoading, setIsLoading ] = useState( true );
  const { showAlert, hideAlert } = CommonAlertModal();

  const { userData } = useContext<UserData>( UserDataContext );

  const getcurrentSessionDetails = useCallback( async () => {
    try {
      setIsLoading( true );

      const payload = {
        StoredProcedureName: 'SMS_Student_Mst_Portal_EducationDetails',
        Parameters: {
          pk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
        },
      };

      const response = await UserService.commonApiEndpoint(
        JSON.stringify( payload )
      );

      if ( response.data?.Table?.length > 0 ) {
        setAcademicDetails( response.data.Table );
      } else {
        showAlert(
          'Academic Details not available!',
          'Please try again.',
          'Continue',
          () => hideAlert()
        );
      }
    } catch ( error ) {
      console.log( 'Error in getting profile data:', error );
    } finally {
      setIsLoading( false );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ userData ] );

  useEffect( () => {
    if ( userData?.pk_stuid || userData?.user?.pk_stuid ) {
      getcurrentSessionDetails();
    }
  }, [ getcurrentSessionDetails, userData ] );


  const renderSkeletonLoader = () => (
    <View style={ styles.skeletonContainer }>
      <SkeletonPlaceholder
        backgroundColor={ Colors.PRIMARYRGB[ 100 ] }
        highlightColor={ Colors.PRIMARY[ 800 ] }
        speed={ 800 }
      >
        <View style={ { flexDirection: 'column' } }>
          {/* Previous Exam and Stream */ }
          <View
            style={ {
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: hp( 2 ),
            } }
          >
            <View style={ { width: wp( 40 ), height: hp( 4 ) } } />
            <View style={ { width: wp( 40 ), height: hp( 4 ) } } />
          </View>

          {/* Board */ }
          <View style={ { width: wp( 85 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />

          {/* Passing Year and CGPA */ }
          <View
            style={ {
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: hp( 2 ),
            } }
          >
            <View style={ { width: wp( 40 ), height: hp( 4 ) } } />
            <View style={ { width: wp( 40 ), height: hp( 4 ) } } />
          </View>

          {/* Maximum Marks and Marks Obtained */ }
          <View
            style={ {
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: hp( 2 ),
            } }
          >
            <View style={ { width: wp( 40 ), height: hp( 4 ) } } />
            <View style={ { width: wp( 40 ), height: hp( 4 ) } } />
          </View>
        </View>
      </SkeletonPlaceholder>
    </View>
  );

  const renderCurrentSessionDetails = ( {
    item,
  }: {
    item: any;
    index: number;
  } ) => (
    <View style={ styles.textBodyContainer }>
      <View style={ styles.textBody }>
        <FloatingText
          value={ item?.OtherPrevExam }
          label={ 'Previous Exam' }
          iconType={ 'MaterialCommunityIcons' }
          iconName={ 'book-education' }
        />
        <FloatingText
          value={ item?.StreamName }
          label={ `Stream` }
          iconType={ 'FontAwesome' }
          iconName={ 'graduation-cap' }
        />
      </View>

      <FloatingText
        value={ item?.BoardName }
        label={ `Board` }
        iconType={ 'MaterialCommunityIcons' }
        iconName={ 'collage' }
        multiline={ true }
      />

      <View style={ styles.textBody }>
        <FloatingText
          value={ item?.pk_yearID }
          label={ 'Passing Year ' }
          iconType={ 'FontAwesome6' }
          iconName={ 'calendar-week' }
        />
        <FloatingText
          value={ item?.CGPA }
          label={ 'CGPA' }
          iconType={ 'MaterialIcons' }
          iconName={ 'category' }
        />
      </View>

      <View style={ styles.textBody }>
        <FloatingText
          value={ item?.maxmmarks }
          label={ `Maximum Marks` }
          iconType={ 'Octicons' }
          iconName={ 'number' }
        />

        <FloatingText
          value={ item?.marks }
          label={ `Marks Obt.` }
          iconType={ 'Octicons' }
          iconName={ 'number' }
        />
      </View>
    </View>
  );

  return (

    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Academic Details"
        onBack={ () => navigation.goBack() }
      />
      <ScrollView
        style={ styles.listView }
        contentContainerStyle={ { paddingBottom: hp( 1 ) } }
        showsVerticalScrollIndicator={ false }
      >
        { isLoading && (
          <>
            { renderSkeletonLoader() }
            { renderSkeletonLoader() }
            { renderSkeletonLoader() }
          </>
        ) }
        <FlatList
          data={ academicDetails }
          showsVerticalScrollIndicator={ false }
          renderItem={ renderCurrentSessionDetails }
          keyExtractor={ ( item: any, index: number ) =>
            `${ item.rollno }-${ index }`
          }
          ListEmptyComponent={ <EmptyFlatList message={ 'No Academic Details Available' } /> }
          scrollEnabled={ false }
        />
      </ScrollView>
    </ImageBackground>

  );
};

export default AcademicDetails;
