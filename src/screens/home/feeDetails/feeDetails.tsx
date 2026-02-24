import {
  View,
  ImageBackground,
  StyleSheet,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { HomeStackProps } from '../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import {
  CommonAlertModal,
  CustomHeader,
  FeeAccordian,
  SkeletonLoader,
} from '../../../components';
import { UserService } from '../../../service';
import { Images, Colors } from '../../../constant';
import styles from './feeDetails.styles';


type FeeDetailsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'FeeDetails'
>;

interface FeeDetailSection {
  DegreeCycle: number;
  DegreeCycleName: string;
  Cls: string;
}

const FeeDetails = () => {
  const navigation = useNavigation<FeeDetailsScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const [ sections, setSections ] = useState<FeeDetailSection[]>( [] );
  const [ isLoading, setIsLoading ] = useState( false );
  const { showAlert, hideAlert } = CommonAlertModal();

  useEffect( () => {
    const getFeeDetails = async () => {
      try {
        setIsLoading( true );
        const payload = {
          StoredProcedureName: 'StudentFee_Details_N',
          Parameters: {
            fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };
        const res = await UserService.commonApiEndpoint( JSON.stringify( payload ) );
        if ( res?.data?.Table1.length > 0 ) {
          setSections( res?.data?.Table1 );
        } else {
          showAlert(
            'No Data Found',
            'There is no fee details available for this student.',
            'Continue',
            () => hideAlert(),
          );
        }
      } catch ( error ) {
        console.log( 'error:', error );
      } finally {
        setIsLoading( false );
      }
    };
    getFeeDetails();
  }, [ userData, showAlert, hideAlert ] );




  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ styles.backgroundImage }
      resizeMode="cover"
    >
      <CustomHeader title="Fee Details" onBack={ () => navigation.goBack() } />
      <View style={ styles.mainContent }>
        <View style={ { flex: 1 } }>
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
              <SkeletonLoader
                itemCount={ 8 }
                showLabel={ false }
                showButton={ false }
              />
            </View>
          ) }

          <FeeAccordian item={ sections } />
        </View>
      </View>
    </ImageBackground>
  );
};

export default FeeDetails;
