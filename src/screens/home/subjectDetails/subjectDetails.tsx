import {
  View,
  ImageBackground,
  FlatList,
  SafeAreaView,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import {
  CommonAlertModal,
  CustomHeader,
  EmptyFlatList,
  FloatingText,
} from '../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Colors, Images } from '../../../constant';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import { UserService } from '../../../service';
import styles from './subjectDetails.styles';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

type currentSessionDetailsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'SubjectDetails'
>;
const SubjectDetails = () => {
  const navigation = useNavigation<currentSessionDetailsScreenNavigationType>();
  const [ subjectDetails, setSubjectDetails ] = useState<any>( null );
  const [ isLoading, setIsLoading ] = useState<boolean>( true );
  const { userData } = useContext<UserData>( UserDataContext );
  const { showAlert, hideAlert } = CommonAlertModal();

  useEffect( () => {
    const getSubjectDetails = async () => {
      try {
        const payload = {
          StoredProcedureName: 'SMS_Student_Mst_GetSubjectDtl',
          Parameters: {
            fk_sid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };
        setIsLoading( true );
        await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
          async response => {
            if ( response.data && response.data?.Table1 ) {
              setSubjectDetails( response.data?.Table1 );
              setIsLoading( false );
            } else {
              setIsLoading( false );
              showAlert(
                'Something went wrong!',
                'There is some issue to fetch subject details. Please try again.',
                'Continue',
                () => hideAlert(),
              );
            }
          },
        );
      } catch ( error ) {
        console.log( 'Error in getting subject data:', error );
        showAlert(
          'Error',
          'Failed to fetch subject details. Please try again later.',
          'OK',
          () => hideAlert(),
        );
        setIsLoading( false );
      }
    };
    getSubjectDetails();
  }, [ userData, showAlert, hideAlert ] );



  const renderSubjectDetails = ( {
    item,
  }: {
    item: any;
  } ) => (
    <View style={ styles.textBodyContainer }>
      <View style={ styles.textBody }>
        <FloatingText
          value={ item?.code }
          label={ 'Subject Code' }
          iconType={ 'MaterialCommunityIcons' }
          iconName={ 'book-education' }
        />
        <FloatingText
          value={ item?.DegreeCycle }
          label={ `Degree Cycle` }
          iconType={ 'FontAwesome6' }
          iconName={ 'calendar-week' }
        />
      </View>

      <FloatingText
        value={ item?.description }
        label={ `Subject Name` }
        iconType={ 'MaterialCommunityIcons' }
        iconName={ 'collage' }
        multiline={ true }
      />
    </View>
  );

  const renderFormSkeleton = () => (
    <View style={ styles.skeletonContainer }>
      <SkeletonPlaceholder
        backgroundColor={ Colors.PRIMARYRGB[ 100 ] }
        highlightColor={ Colors.PRIMARY[ 800 ] }
        speed={ 800 }
      >
        <View>
          <View
            style={ { flexDirection: 'row', justifyContent: 'space-between' } }
          >
            <View
              style={ { width: wp( 42 ), height: hp( 4 ), marginBottom: hp( 2 ) } }
            />
            <View
              style={ { width: wp( 42 ), height: hp( 4 ), marginBottom: hp( 2 ) } }
            />
          </View>
          <View style={ { width: wp( 90 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />
        </View>
      </SkeletonPlaceholder>
    </View>
  );

  return (
    <SafeAreaView style={ { flex: 1, backgroundColor: Colors.SECONDARY[ 200 ] } }>
      <ImageBackground
        source={ Images.img_dashboardBackground }
        style={ { flex: 1 } }
        resizeMode="cover"
      >
        <CustomHeader
          title="Subject Details"
          onBack={ () => navigation.goBack() }
        />

        { isLoading ? (
          <View>
            { renderFormSkeleton() }
            { renderFormSkeleton() }
            { renderFormSkeleton() }
          </View>
        ) : (
          <View style={ styles.listView }>
            <FlatList
              data={ subjectDetails }
              showsVerticalScrollIndicator={ false }
              renderItem={ renderSubjectDetails }
              keyExtractor={ ( item: any, index: number ) =>
                `${ item.rollno }-${ index }`
              }
              ListEmptyComponent={ <EmptyFlatList message='No subject details available' /> }
            />
          </View>
        ) }
      </ImageBackground>
    </SafeAreaView>
  );
};

export default SubjectDetails;
