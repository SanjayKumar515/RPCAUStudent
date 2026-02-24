import {
  View,
  Text,
  ImageBackground,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import {
  CustomHeader,
  TextView,
  FullScreenView,
  CommonAlertModal,
} from '../../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Colors, Images } from '../../../../constant';
import { UserData, UserDataContext } from '../../../../context/userDataContext';
import { UserService } from '../../../../service';
import styles from './certificateDetails.styles';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

type CertificateDetailsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'CertificateDetails'
>;

const CertificateDetails = () => {
  const navigation = useNavigation<CertificateDetailsScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const [ certificateDetails, setCertificateDetails ] = useState<any>( null );
  const [ showPhotoModal, setShowPhotoModal ] = useState( false );
  const [ showSignatureModal, setShowSignatureModal ] = useState( false );
  const [ isLoading, setIsLoading ] = useState( true );
  const { showAlert, hideAlert } = CommonAlertModal();

  useEffect( () => {
    const getCertificateDetails = async () => {
      try {
        const payload = {
          StoredProcedureName: 'ACD_StudentDocuments_Dtl_Upload',
          Parameters: {
            fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };
        setIsLoading( true );
        await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
          async response => {
            if ( response?.data ) {
              setCertificateDetails( response?.data );
              setIsLoading( false );
            } else {
              showAlert(
                'Something went wrong!',
                'There is some file Please try again.',
                'Continue',
                () => hideAlert(),
              );
              setIsLoading( false );
            }

          },
        );
      } catch ( error ) {
        console.log( 'Error in getting profile data:', error );
        setIsLoading( false );
      } finally {
        setIsLoading( false );
      }
    };

    getCertificateDetails();
  }, [ userData, showAlert, hideAlert ] );


  const renderViewButton = ( onPress: () => void ) => (
    <TouchableOpacity style={ styles.viewButton } onPress={ onPress }>
      <Text style={ styles.viewText }>View</Text>
    </TouchableOpacity>
  );

  const renderSkeletonLoader = () => (
    <>
      <View style={ styles.section }>
        <SkeletonPlaceholder
          backgroundColor={ Colors.PRIMARYRGB[ 100 ] }
          highlightColor={ Colors.PRIMARY[ 800 ] }
          speed={ 800 }
        >
          <View style={ styles.labelRow }>
            <View style={ { width: wp( 60 ), height: hp( 3 ) } } />
            <View style={ { width: wp( 15 ), height: hp( 3 ) } } />
          </View>
          <View
            style={ [ styles.uploadBox, { backgroundColor: 'transparent' } ] }
          />
        </SkeletonPlaceholder>
      </View>

      <View style={ styles.section }>
        <SkeletonPlaceholder
          backgroundColor={ Colors.PRIMARYRGB[ 100 ] }
          highlightColor={ Colors.PRIMARY[ 800 ] }
          speed={ 800 }
        >
          <View style={ styles.labelRow }>
            <View style={ { width: wp( 90 ), height: hp( 30 ) } } />
            <View style={ { width: wp( 90 ), height: hp( 10 ) } } />
          </View>
          <View
            style={ [
              styles.uploadBoxSignature,
              { backgroundColor: 'transparent' },
            ] }
          />
        </SkeletonPlaceholder>
      </View>
    </>
  );

  console.log( "certificateDetails?.Table[ 0 ]?.IconFullPath", certificateDetails?.Table[ 0 ]?.IconFullPath );

  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Certificate Details"
        onBack={ () => navigation.goBack() }
      />

      { isLoading ? (
        renderSkeletonLoader()
      ) : (
        <>
          <View style={ styles.section }>
            <View style={ styles.labelRow }>
              <TextView style={ styles.label }>
                { certificateDetails?.Table[ 0 ]?.description || 'Photo' }
              </TextView>
              { certificateDetails?.Table[ 0 ]?.IconFullPath &&
                renderViewButton( () => setShowPhotoModal( true ) ) }
            </View>
            <View style={ styles.uploadBox }>
              <Image
                source={
                  certificateDetails?.Table[ 0 ]?.IconFullPath
                    ? { uri: certificateDetails?.Table[ 0 ]?.IconFullPath }
                    : Images.ic_noImage
                }
                style={ styles.uploadImage }
                resizeMode="contain"
              />



            </View>
          </View>

          <View style={ styles.section }>
            <View style={ styles.labelRow }>
              <TextView style={ styles.label }>
                { certificateDetails?.Table[ 1 ]?.description || 'Signature' }
              </TextView>
              { certificateDetails?.Table[ 1 ]?.IconFullPath &&
                renderViewButton( () => setShowSignatureModal( true ) ) }
            </View>
            <View style={ styles.uploadBoxSignature }>
              <Image
                source={
                  certificateDetails?.Table[ 1 ]?.IconFullPath
                    ? { uri: certificateDetails.Table[ 1 ].IconFullPath }
                    : Images.ic_uploadSignature
                }
                style={ styles.uploadIcon }
                resizeMode="contain"
              />
            </View>
          </View>

          <FullScreenView
            visible={ showPhotoModal }
            imageUrl={ certificateDetails?.Table[ 0 ]?.IconFullPath || '' }
            onClose={ () => setShowPhotoModal( false ) }
          />

          <FullScreenView
            visible={ showSignatureModal }
            imageUrl={ certificateDetails?.Table[ 1 ]?.IconFullPath || '' }
            onClose={ () => setShowSignatureModal( false ) }
          />
        </>
      ) }
    </ImageBackground>
  );
};

export default CertificateDetails;
