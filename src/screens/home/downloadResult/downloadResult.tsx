import {
  View,
  ImageBackground,
  FlatList,
  Platform,
  Alert,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import {
  CommonAlertModal,
  CommonLoader,
  CustomHeader,
  Button,
  FloatingText,
  EmptyFlatList,
} from '../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Colors, Images } from '../../../constant';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import { UserService } from '../../../service';
import FileViewer from 'react-native-file-viewer';
import { openSettings, PERMISSIONS, request } from 'react-native-permissions';
import RNFetchBlob from 'react-native-blob-util';
import styles from './downloadResult.styles';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

type DownloadResultScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'DownloadResult'
>;
const DownloadResult = () => {
  const navigation = useNavigation<DownloadResultScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const { showAlert, hideAlert } = CommonAlertModal();
  const { showLoader, hideLoader } = CommonLoader();
  const [ result, setResult ] = useState<any>( null );
  const [ isLoading, setIsLoading ] = useState<boolean>( true );

  useEffect( () => {
    const getcurrentSessionDetails = async () => {
      try {
        setIsLoading( true );

        const payload = {
          StoredProcedureName: 'Student_Result_Status',
          Parameters: {
            fk_sid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };

        const response = await UserService.commonApiEndpoint(
          JSON.stringify( payload ),
        );

        if ( response.data?.Table?.length > 0 ) {
          setResult( response.data.Table );
        } else {
          showAlert(
            'No Result Found',
            'No result data available for your account.',
            'OK',
            () => {
              setResult( [] );
              hideAlert();   // 👈 call after state update
            },
          );
        }

      } catch ( error ) {
        console.log( 'Error in getting profile data:', error );
      } finally {
        setIsLoading( false );
      }
    };

    if ( userData ) {
      getcurrentSessionDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ userData ] );



  const downloadResultPdf = async ( pdfPath: any ) => {
    await request(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.MEDIA_LIBRARY
        : Number( Platform.Version ) >= 33
          ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
          : PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
    ).then( permission => {
      if ( permission === 'granted' ) {
        downloadPdf( pdfPath );
      } else if ( permission === 'blocked' ) {
        downloadPdf( pdfPath );
      } else {
        Alert.alert(
          'RPCAU Student',
          'RPCAU would like to access your media permission for downloding pdf',
          [
            {
              text: 'Cancel',
              onPress: () => console.log( 'Cancel Pressed' ),
              style: 'cancel',
            },
            {
              text: 'OK',
              onPress: () =>
                openSettings().catch( () =>
                  console.warn( 'cannot open settings' ),
                ),
            },
          ],
        );
      }
    } );
  };

  const getFileExtension = ( url: string ) => {
    try {
      return url.split( '.' ).pop()?.split( '?' )[ 0 ] || 'file';
    } catch ( error ) {
      console.log( 'Error in get file extension', error );
    }
  };

  //Download PDF
  const downloadPdf = ( fileUrl: string ) => {
    try {
      showLoader();
      const {
        dirs: { DownloadDir, DocumentDir },
      } = RNFetchBlob.fs;
      const { config } = RNFetchBlob;
      const isIOS = Platform.OS == 'ios';
      const aPath = Platform.select( { ios: DocumentDir, android: DownloadDir } );
      const timestamp = new Date().getTime();
      const fileExtension = getFileExtension( fileUrl );
      const dynamicFileName = `Doc${ timestamp }.${ fileExtension }`;
      const fPath = `${ aPath }/${ dynamicFileName }`;
      const configOptions: any = Platform.select( {
        ios: {
          fileCache: true,
          path: fPath,
          notification: true,
        },
        android: {
          fileCache: false,
          addAndroidDownloads: {
            useDownloadManager: true,
            notification: true,
            path: fPath,
            description: 'Downloading file...',
          },
        },
      } );
      hideLoader();
      if ( isIOS ) {
        config( configOptions )
          .fetch( 'GET', fileUrl )
          .then( res => {
            setTimeout( () => {
              RNFetchBlob.ios.openDocument( res.data );
            }, 300 );
          } )
          .catch( errorMessage => {
            console.log( 'Error in Download jpg', errorMessage );
          } );
      } else {
        config( configOptions )
          .fetch( 'GET', fileUrl )
          .then( res => {
            showAlert(
              'Download successfully!',
              'File download successfully in download folder.',
              'View',
              () => {
                requestToViewPDF( res?.data );
              },
            );
          } )
          .catch( errorMessage => {
            console.log( 'Error in Download file', errorMessage );
          } );
      }
    } catch ( error ) {
      hideLoader();
      showAlert(
        'Something went wrong!',
        'There is some issue in download file Please try again.',
        'Continue',
        () => hideAlert(),
      );
      console.log( 'Error in create file', error );
    } finally {
      hideLoader();
    }
  };

  // Open the downloaded PDF
  const requestToViewPDF = async ( newFilePath: string | any ) => {
    try {
      hideAlert();
      if ( Platform.OS === 'android' ) {
        await FileViewer.open( newFilePath )
          .then( () => { } )
          .catch( error => {
            console.log( 'error', error );
          } );
      }
    } catch ( error ) {
      console.log( 'Error in open file', error );
      showAlert(
        'Something went wrong!',
        'There is some issue in view file Please check in your download folder.',
        'Continue',
        () => hideAlert(),
      );
    }
  };

  // Render function for each result item
  const renderResult = ( { item }: { item: any } ) => {
    return (
      <View style={ styles.textBodyContainer }>

        <View style={ styles.textBody }>
          <FloatingText
            value={ item?.DegreeCycle }
            label={ `Degree Cycle` }
            iconType={ 'FontAwesome' }
            iconName={ 'graduation-cap' }

          />

          <FloatingText
            value={ item?.SessionName }
            label={ 'Session' }
            iconType={ 'MaterialCommunityIcons' }
            iconName={ 'book-education' }
          />
        </View>

        <FloatingText
          value={ item?.Subject }
          label={ `Subject` }
          iconType={ 'FontAwesome5' }
          iconName={ 'book-reader' }
          multiline={ true }
        />
        <Button
          style={ styles.button }
          title="Download"
          onPress={ () => downloadResultPdf( item.HTTPPath ) }
          showIcon={ true }
          icon={ Images.ic_pdf }
          showfileSize={ true }
          pdfFileSize={ '50 KB' }
        />
      </View>
    );
  };

  const renderResultSkeleton = () => (
    <View style={ styles.skeletonContainer }>
      <SkeletonPlaceholder
        backgroundColor={ Colors.PRIMARYRGB[ 100 ] }
        highlightColor={ Colors.PRIMARY[ 800 ] }
        speed={ 800 }
      >
        <View style={ { flexDirection: 'column' } }>
          {/* Candidate Name */ }
          <View style={ { width: wp( 85 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />

          {/* Degree Cycle */ }
          <View style={ { width: wp( 75 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />

          {/* Roll No and Session */ }
          <View
            style={ {
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: hp( 2 ),
            } }
          >
            <View style={ { width: wp( 42 ), height: hp( 4 ) } } />
            <View style={ { width: wp( 42 ), height: hp( 4 ) } } />
          </View>

          {/* Subject */ }
          <View style={ { width: wp( 80 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />

          {/* College */ }
          <View style={ { width: wp( 85 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />

          {/* Download Button */ }
          <View style={ { width: wp( 45 ), height: hp( 5 ), marginTop: hp( 2 ) } } />
        </View>
      </SkeletonPlaceholder>
    </View>
  );

  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Download Result"
        onBack={ () => navigation.goBack() }
      />

      { isLoading ? (
        <FlatList
          data={ [ 1 ] }
          keyExtractor={ item => item.toString() }
          contentContainerStyle={ { padding: 16 } }
          renderItem={ () => renderResultSkeleton() }
        />
      ) : (
        <FlatList
          data={ result }
          keyExtractor={ ( item, idx ) => idx.toString() }
          contentContainerStyle={ { padding: 16 } }
          renderItem={ renderResult }
          ListEmptyComponent={ <EmptyFlatList message={ 'No Result Available' } /> }
        />
      ) }
    </ImageBackground>
  );
};

export default DownloadResult;
