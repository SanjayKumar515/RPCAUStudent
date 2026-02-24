import {
  View,
  ImageBackground,
  ScrollView,
  FlatList,
  StyleSheet,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import {
  CommonAlertModal,
  CustomHeader,
  EmptyFlatList,
  FloatingText,
  Label,
  SkeletonLoader,
} from '../../../../components';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Colors, Images } from '../../../../constant';
import { UserData, UserDataContext } from '../../../../context/userDataContext';
import { UserService } from '../../../../service';
import styles from './basicDetails.styles';


type BasicDetailsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'BasicDetails'
>;
const BasicDetails = () => {
  const navigation = useNavigation<BasicDetailsScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const [ basicDetails, setBasicDetails ] = useState<any>( null );
  const [ isLoading, setIsLoading ] = useState( true );
   const { showAlert, hideAlert } = CommonAlertModal();

  useEffect( () => {
    const getProfileData = async () => {
      try {
        setIsLoading( true );
        const payload = {
          StoredProcedureName: 'SMS_Student_Mst_Portal_GetDetails',
          Parameters: {
            pk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };
        await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
          async res => {
            if ( res.data?.Table ) {
              setBasicDetails( res.data?.Table );
              setIsLoading( false );
            } else {
              showAlert(
                'Something went wrong!',
                'Please try again.',
                'Continue',
                () => hideAlert(),
              );
            }

          },
        );
      } catch ( error ) {
        console.log( 'Error in getting profile data:', error );
      } finally {
        setIsLoading( false );
      }
    };
    getProfileData();
  }, [ userData, showAlert,hideAlert ] );


  const renderBasicDetails = ( {
    item,
  }: {
    item: any;
    index: number;
  } ) => {
    return (
      <View style={ styles.textBodyContainer }>
        <View style={ styles.textBody }>
          <FloatingText
            value={ item?.fullname }
            label={ 'Candidate Name ' }
            iconType={ 'Entypo' }
            iconName={ 'user' }
          />
          <FloatingText
            value={ item?.mname }
            label={ `Mother's Name ` }
            iconType={ 'Ionicons' }
            iconName={ 'woman-sharp' }
          />
        </View>

        <FloatingText
          value={ item?.fname }
          label={ `Father's Name` }
          iconType={ 'Ionicons' }
          iconName={ 'man' }
          multiline={ true }
        />

        <View style={ styles.textBody }>
          <FloatingText
            value={ item?.dob }
            label={ 'Date of Birth ' }
            iconType={ 'FontAwesome5' }
            iconName={ 'calendar-day' }
          />
          <FloatingText
            value={ item?.gender }
            label={ `Gender` }
            iconType={ 'FontAwesome' }
            iconName={ item?.gender === 'Female' ? 'female' : 'male' }
          />
        </View>

        <View style={ styles.textBody }>
          <FloatingText
            value={ item?.Religion }
            label={ 'Religion' }
            iconType={ 'FontAwesome6' }
            iconName={ 'hands-praying' }
          />
          <FloatingText
            value={ item?.Nationality }
            label={ `Nationality` }
            iconType={ 'Fontisto' }
            iconName={ 'yandex-international' }
          />
        </View>

        <FloatingText
          value={ item?.c_email }
          label={ 'Email Id' }
          iconType={ 'Entypo' }
          iconName={ 'mail' }
          multiline={ true }
        />

        <Label text={ 'Correspondence Address' } />

        <FloatingText
          value={ item?.C_Address }
          label={ `Address` }
          iconType={ 'Entypo' }
          iconName={ 'location' }
          multiline={ true }
        />

        <View style={ styles.textBody }>
          <FloatingText
            value={ item?.C_State }
            label={ 'State' }
            iconType={ 'Entypo' }
            iconName={ 'address' }
          />
          <FloatingText
            value={ item?.C_District }
            label={ `District` }
            iconType={ 'FontAwesome' }
            iconName={ 'map' }
          />
        </View>
        <View style={ styles.textBody }>
          <FloatingText
            value={ item?.C_PinCode }
            label={ 'Pincode' }
            iconType={ 'Octicons' }
            iconName={ 'number' }
            multiline={ true }
          />
        </View>

        <Label text={ 'Permanent Address' } />

        <FloatingText
          value={ item?.P_Address }
          label={ `Address` }
          iconType={ 'Entypo' }
          iconName={ 'address' }
          multiline={ true }
        />

        <View style={ styles.textBody }>
          <FloatingText
            value={ item?.P_State }
            label={ 'State' }
            iconType={ 'Entypo' }
            iconName={ 'address' }
          />
          <FloatingText
            value={ item?.P_District }
            label={ `District` }
            iconType={ 'FontAwesome' }
            iconName={ 'map' }
          />
        </View>
        <View style={ styles.textBody }>
          <FloatingText
            value={ item?.P_PinCode }
            label={ 'Pincode' }
            iconType={ 'Octicons' }
            iconName={ 'number' }
            multiline={ true }
          />
        </View>
      </View>
    );
  };

  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Basic Details"
        onBack={ () => navigation.navigate( "Profile" ) }
      />
      <ScrollView
        // contentContainerStyle={{ paddingBottom: hp(2) }}
        showsVerticalScrollIndicator={ false }
      >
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
            data={ basicDetails }
            showsVerticalScrollIndicator={ false }
            renderItem={ renderBasicDetails }
            keyExtractor={ ( item: any, index: number ) =>
              `${ item.rollno }-${ index }`
            }
            ListEmptyComponent={ <EmptyFlatList message={ 'No Basic Details Available' } /> }
            scrollEnabled={ false }
          />
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default BasicDetails;
