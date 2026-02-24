import {
  View,
  ImageBackground,
  FlatList,
  StyleSheet,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import {
  CustomHeader,
  FloatingText,
  SkeletonLoader,
  CommonAlertModal,
  EmptyFlatList,
} from '../../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Colors, Images } from '../../../../constant';
import { UserData, UserDataContext } from '../../../../context/userDataContext';
import { UserService } from '../../../../service';
import styles from './currentSessionDetails.styles';


type currentSessionDetailsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'currentSessionDetails'
>;
const CurrentSessionDetails = () => {
  const navigation = useNavigation<currentSessionDetailsScreenNavigationType>();
  const [ currentSessionDetails, setCurrentSessionDetails ] = useState<any>( null );
  const [ isLoading, setIsLoading ] = useState( true );
  const { showAlert, hideAlert } = CommonAlertModal();

  const { userData } = useContext<UserData>( UserDataContext );

  useEffect( () => {
    const getCurrentSessionDetails = async () => {
      try {
        setIsLoading( true );
        const payload = {
          StoredProcedureName: 'SMS_Student_Mst_Portal_AcademicDetails',
          Parameters: {
            pk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };
        const response = await UserService.commonApiEndpoint(
          JSON.stringify( payload ),
        );
        if ( response.data?.Table ) {
          setCurrentSessionDetails( response.data?.Table );
          setIsLoading( false );
        } else {
          showAlert(
            'Something went wrong!',
            'There is some issue to fetch subject details. Please try again.',
            'Continue',
            () => hideAlert(),
          );
        }

      } catch ( error ) {
        console.log( 'Error in getting profile data:', error );
        setIsLoading( false );
      }finally{
         setIsLoading( false );
      }
    };
    getCurrentSessionDetails();
  }, [ userData, showAlert, hideAlert ] );


  const renderCurrentSessionDetails = ( {
    item
  }: {
    item: any;
  } ) => (
    <View style={ styles.textBodyContainer }>
      <View style={ styles.textBody }>
        <FloatingText
          value={ item?.fk_adm_session }
          label={ 'Admission Session ' }
          iconType={ 'MaterialCommunityIcons' }
          iconName={ 'book-education' }
        />
        <FloatingText
          value={ item?.fk_curr_session }
          label={ `Current Session` }
          iconType={ 'FontAwesome6' }
          iconName={ 'calendar-week' }
        />
      </View>

      <FloatingText
        value={ item?.CollegeName }
        label={ `College / Department` }
        iconType={ 'MaterialCommunityIcons' }
        iconName={ 'collage' }
        multiline={ true }
      />
      <View style={ styles.textBody }>
        <FloatingText
          value={ item?.DegreeCycle }
          label={ 'Degree Cycle ' }
          iconType={ 'FontAwesome' }
          iconName={ 'graduation-cap' }
        />

        <FloatingText
          value={ item?.rollno }
          label={ 'Roll No.' }
          iconType={ 'Octicons' }
          iconName={ 'number' }
        />
      </View>
      <FloatingText
        value={ item?.subjectName }
        label={ `Subject` }
        iconType={ 'FontAwesome5' }
        iconName={ 'book-reader' }
        multiline={ true }
      />

      <FloatingText
        value={ item?.Stucategory }
        label={ 'Category' }
        iconType={ 'MaterialIcons' }
        iconName={ 'category' }
        multiline={ true }
      />




      <FloatingText
        value={ item?.enrollmentno }
        label={ `Enrollment No` }
        iconType={ 'Octicons' }
        iconName={ 'number' }
        multiline={ true }
      />

      <FloatingText
        value={ item?.USID }
        label={ 'USID' }
        iconType={ 'MaterialIcons' }
        iconName={ 'category' }
        multiline={ true }
      />
    </View>
  );

  return (

    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Current Session Details"
        onBack={ () => navigation.goBack() }
      />
      <View style={ styles.listView }>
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
            { <SkeletonLoader itemCount={ 7 } showButton={ false } /> }
          </View>
        ) }
        <FlatList
          data={ currentSessionDetails }
          showsVerticalScrollIndicator={ false }
          renderItem={ renderCurrentSessionDetails }
          keyExtractor={ ( item: any, index: number ) =>
            `${ item.rollno }-${ index }`
          }
          ListEmptyComponent={ <EmptyFlatList message={ 'No Academic Details Available' } /> }
          scrollEnabled={ false }
        />
      </View>
    </ImageBackground>

  );
};

export default CurrentSessionDetails;
