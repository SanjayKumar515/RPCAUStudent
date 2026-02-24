import {
  View,
  ImageBackground,
  ScrollView,
  FlatList,
  Platform,
  Alert,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { HomeStackProps } from '../../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { UserData, UserDataContext } from '../../../../context/userDataContext';
import {
  Button,
  CommonAlertModal,
  CommonLoader,
  CustomHeader,
  FloatingText,
  Label,
  EmptyFlatList,
} from '../../../../components';
import { UserService } from '../../../../service';
import { Images, Colors } from '../../../../constant';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import styles from './downloadRegCard.styles';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { openSettings, PERMISSIONS, request } from 'react-native-permissions';
import FileViewer from 'react-native-file-viewer';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import { getCurrentTime } from '../../../../helpers/helpers';

const timestamp = new Date().getTime();


type DownloadRegCardScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'DownloadRegCard'
>;

const DownloadRegCard = () => {
  const navigation = useNavigation<DownloadRegCardScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const [ registrationCard, setRegistrationCard ] = useState<any>( [] );
  const [ isLoading, setIsLoading ] = useState<boolean>( true );
  const { showAlert, hideAlert } = CommonAlertModal();
  const { showLoader, hideLoader } = CommonLoader();


  console.log( " userData?.pk_stuid || userData?.user?.pk_stuid,", userData?.pk_stuid || userData?.user?.pk_stuid, );


  useEffect( () => {
    const getRegistrationCard = async () => {
      try {
        const payload = {
          StoredProcedureName: 'Registration_Card',
          Parameters: {
            fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };
        setIsLoading( true );
        await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
          async response => {
            if ( response && response.data ) {
              setRegistrationCard( response.data?.Table );
              setIsLoading( false );
            } else {
              setIsLoading( false );
              showAlert(
                'Something went wrong!',
                'Unable to fetch registration card details. Please try again.',
                'Continue',
                () => hideAlert(),
              );
            }
          },
        );
      } catch ( error ) {
        console.log( 'Error in getting subject data:', error );
        setIsLoading( false );
        showAlert(
          'Something went wrong!',
          'An error occurred while fetching the registration card. Please try again.',
          'Continue',
          () => hideAlert(),
        );
      } finally {
        setIsLoading( false );
      }
    };
    getRegistrationCard();
  }, [ userData, showAlert, hideAlert ] );



  // Request Media Permission & download Registration Card
  const downloadRegistrationCard = async ( data: any ) => {
    try {
      const payload = {
        StoredProcedureName: 'Stu_RegistrationCard1',
        Parameters: {
          fk_regallocid: data?.fk_regallocid,
        },
      };
      showLoader();

      const response = await UserService.commonApiEndpoint(
        JSON.stringify( payload ),
      );
      const registrationCardData = response?.data?.Table;
      requestPermissionRegistrationCard( registrationCardData );
      hideLoader();
    } catch ( error ) {
      console.log( 'Error in downloading pay receipt:', error );
      hideLoader();
      showAlert(
        'Something went wrong!',
        'There is some issue in downloading pay receipt. Please try again.',
        'Continue',
        () => hideAlert(),
      );
    } finally {
      hideLoader();
    }
  };
  const requestPermissionRegistrationCard = async ( data: any ) => {
    await request(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.MEDIA_LIBRARY
        : Number( Platform.Version ) >= 33
          ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
          : PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
    ).then( result => {
      if ( result === 'granted' ) {
        createRegistrationCard( data );
      } else if ( result === 'blocked' ) {
        createRegistrationCard( data );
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

  const createRegistrationCard = async ( data: any ) => {
    try {
      showLoader();
      const subjectDetails = data
        .map( ( item: any, index: number ) => {
          return ` <tr>
                 <td align="center">${ index + 1 }</td>
                 <td>${ item?.CourseTitle }</td>
                 <td align="center">${ item?.CourseCodeNo }</td>
                 <td align="center">${ item?.CH } (${ item?.CreditHours })</td>
                 <td>&nbsp;</td>
                 <td>${ item?.Instructor }</td>
                 <td align="center">${ item?.Approved_status }</td>
                  </tr>`;
        } )
        .join( '' );
      let options = {
        html: `<!DOCTYPE html>
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Untitled Document</title>
</head>
<style>
/*this css work on print page default date time and page title print on page */
/*@page { size: auto;  margin: 5mm 5mm; }*/
/*End of this css work on print page default date time and page title print on page */
body {
    font-family:Arial, Helvetica, sans-serif;
    font-size:12px;
    line-height:18px;
    color:#000;
}
.logo {
    float:left;
    margin-right:10px;
}
.logo_name {
    float:left;
    margin-top:13px;
    font-size:14px;
    font-weight:bold;
}
table { border-collapse: collapse;}
table tr td {
    padding: 3px;
    border-collapse: collapse;
    /*border: solid 1px #333;*/
}
/* this css work on page break to next page */
@media print {
    table { page-break-inside:auto }
    tr { page-break-inside:avoid; page-break-after:auto }
}
/* End of this css work on page break to next page */
</style>
<body>
<div style="border:1px solid #333;">
<table width="100%" border="0" style="border-collapse: collapse;" cellspacing="0" cellpadding="5">
  <tr>
    <td align="left" style="border-bottom:1px solid transparent;border-right:1px solid transparent;"><img src=${ Images.logoUrlImage } width="76" height="71"></td>
    <td align="left" style="border-bottom:1px solid transparent;border-right:1px solid transparent;"><strong style="font-size:20px;">Dr. Rajendra Prasad Central Agricultural University</strong><br/>
      <strong style="font-size:16px;">Pusa, Samastipur – 848125, Bihar, India</strong></td>
    <td align="right" style="border-bottom:1px solid transparent;"><img src=${ Images.logoUrlImage } width="76" height="71"></td>
  </tr>
</table>
  <table width="100%" border="0" style="border-collapse: collapse;" cellspacing="0" cellpadding="5">
             <tr>
                <td width="60%" align="right">Course Registration Card</td>
                <td width="40%" align="right">Date of Registration : ${ data[ 0 ]?.RegDate
          }</td>
          </tr>
</table>
<table width="100%" border="0" cellspacing="0" cellpadding="4" style="border-collapse: collapse;">
  <tr>
  <td style="border-top:1px solid #000;"><strong> Registration No.</strong></td>
  <td style="border-top:1px solid #000;"><strong>:</strong></td>
  <td style="border-top:1px solid #000;">${ data[ 0 ]?.RegNo }</td>
        <td style="border-top:1px solid #000;"><strong>Session</strong></td>
  <td style="border-top:1px solid #000;"><strong>:</strong></td>
        <td style="border-top:1px solid #000;">${ data[ 0 ]?.Session } </td>
  </tr>
  <tr>
  <td><strong>Name of the College/Department</strong></td>
  <td><strong>:</strong></td>
  <td>${ data[ 0 ]?.College }</td>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
  </tr>
  <tr>
  <td><strong> Program/Degree</strong></td>
  <td><strong>:</strong></td>
  <td>${ data[ 0 ]?.Degree } </td>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
  </tr>
</table>
<table width="100%" border="1" cellspacing="0" cellpadding="4" style="border-collapse: collapse;">
      <tr>
    <td width="10%" style="border-right:1px solid transparent;"> <strong>Roll No.</strong></td>
    <td width="2%" style="border-right:1px solid transparent;"><strong>:</strong></td>
    <td width="20%" style="border-right:1px solid transparent;">${ data[ 0 ]?.RollNo
          }</td>
    <td colspan="3">&nbsp;</td>
    <td width="10%" style="border-right:1px solid transparent;border-bottom:1px solid transparent;"><strong>Name of the Student</strong></td>
    <td width="2%" style="border-right:1px solid transparent;border-bottom:1px solid transparent;"><strong>:</strong></td>
    <td width="20%" style="border-bottom:1px solid transparent;">${ data[ 0 ]?.StudentsName
          }</td>
  </tr>
  <tr>
    <td style="border-right:1px solid transparent;"><strong>Semester </strong></td>
    <td style="border-right:1px solid transparent;"><strong>:</strong></td>
    <td style="border-right:1px solid transparent;">${ data[ 0 ]?.DegreeCycle }</td>
    <td width="10%" style="border-right:1px solid transparent;"><strong>Year</strong></td>
    <td width="2%" style="border-right:1px solid transparent;"><strong>:</strong></td>
    <td width="10%">${ data[ 0 ]?.Session }</td>
    <td style="border-right:1px solid transparent;"><strong>Local/HostelAddress</strong></td>
    <td style="border-right:1px solid transparent;"><strong>:</strong></td>
    <td>${ data[ 0 ]?.P_Address }</td>
  </tr>

    </table>
<table width="100%" border="1" style="border-collapse: collapse;" cellspacing="0" cellpadding="5">
  <tr>
    <td align="center"><strong>S No.</strong></td>
    <td align="center"><strong>Course Tilte</strong></td>
    <td align="center"><strong>Course Code</strong></td>
    <td align="center"><strong>Credit  Hours</strong></td>
    <td align="center"><strong>W/A  Repetition</strong></td>
    <td align="center"><strong>Instructor</strong></td>
    <td align="center"><strong>Approved  Status</strong></td>
  </tr>

   ${ subjectDetails }

 </table>
</div>
<table width="100%" border="1" style="border-collapse: collapse;" cellspacing="0" cellpadding="5">
  <tr>
    <td colspan="7" align="center" style="border-left:1px solid transparent;border-right:1px solid transparent;border-bottom:1px solid transparent;"><strong>Total Credit Registered :</strong> ${ data[ 0 ]?.TotalCreditOffered
          }</td>
      </tr>
      <tr>
    <td colspan="7" align="center" style="border-left:1px solid transparent;border-right:1px solid transparent;"><br/><br/><br/><br/><br/><br/></td>
      </tr>
      <tr>
    <td colspan="7" align="center" style="border-left:1px solid transparent;border-right:1px solid transparent;border-bottom:1px solid transparent;">No Need Of Sign</td>
      </tr>
      <tr>
    <td colspan="4" align="left" style="border-left:1px solid transparent;border-right:1px solid transparent;border-bottom:1px solid transparent;">Print Date & Time : <strong>${ new Date().toLocaleDateString() } ${ getCurrentTime() }</strong> </td>
    <td colspan="3" align="right" style="border-left:1px solid transparent;border-right:1px solid transparent;border-bottom:1px solid transparent;">Page : 1 of 1</td>
      </tr>
    </table>
</body>
</html>`,
        fileName: `RegistrationCard`,
        directory: 'Documents',
        base64: true,
      };

      let file = await RNHTMLtoPDF.convert( options );
      const pdfFilePath = file.filePath;
      const newFilePath =
        Platform.OS === 'ios'
          ? `${ RNFS.DocumentDirectoryPath }/RegistrationCard_${ timestamp }.pdf`
          : `${ RNFS.DownloadDirectoryPath }/RegistrationCard_${ timestamp }.pdf`;
      //@ts-ignore
      await RNFS.moveFile( pdfFilePath, newFilePath );
      hideLoader();
      if ( newFilePath ) {
        showAlert(
          'Download successfully!',
          'Student Registration Card download successfully in download folder.',
          'View',
          () => {
            requestToViewPDF( newFilePath );
          },
        );
      } else {
        showAlert(
          'Something went wrong!',
          'There is some issue in dowload Student Registration Card Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in generate Student Registration Card' + error );
    }finally{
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
      console.log( error );

      showAlert(
        'Something went wrong!',
        'There is some issue in view file Please check in your download folder.',
        'Continue',
        () => hideAlert(),
      );
    } finally {
      hideLoader();
    }
  };

  const renderRegistrationCard = ( { item }: { item: any } ) => {
    return (
      <View style={ styles.textBodyContainer }>
        <FloatingText
          value={ item?.Degree }
          label={ `Degree Cycle` }
          iconType={ 'FontAwesome' }
          iconName={ 'graduation-cap' }
          multiline={ true }
        />

        <FloatingText
          value={ item?.AcademicSession }
          label={ 'Academic Session' }
          iconType={ 'MaterialCommunityIcons' }
          iconName={ 'book-education' }
          multiline={ true }
        />

        <FloatingText
          value={ item?.stucat }
          label={ 'Student Category' }
          iconType={ 'MaterialCommunityIcons' }
          iconName={ 'collage' }
          multiline={ true }
        />

        <Button
          style={ styles.button }
          title="Download"
          showIcon={ true }
          icon={ Images.ic_pdf }
          onPress={ () => {
            downloadRegistrationCard( item );
          } }
          showfileSize={ true }
          pdfFileSize={ '50 KB' }
        />
      </View>
    );
  };

  const renderFormSkeleton = () => (
    <View style={ styles.skeletonContainer }>
      <SkeletonPlaceholder
        backgroundColor={ Colors.PRIMARYRGB[ 100 ] }
        highlightColor={ Colors.PRIMARY[ 800 ] }
        speed={ 800 }
      >
        <View style={ { flexDirection: 'column' } }>
          <View style={ { width: wp( 85 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />
          <View style={ { width: wp( 85 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />
          <View style={ { width: wp( 85 ), height: hp( 4 ), marginBottom: hp( 2 ) } } />
          <View
            style={ {
              width: wp( 45 ),
              height: hp( 5 ),
              marginTop: hp( 2 ),
              alignSelf: 'center',
              borderRadius: 10,
            } }
          />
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
        title="Registration Cards"
        onBack={ () => navigation.goBack() }
      />

      <ScrollView
        contentContainerStyle={ { paddingBottom: hp( 4 ) } }
        showsVerticalScrollIndicator={ false }
      >
        { isLoading ? (
          <>
            { renderFormSkeleton() }
            { renderFormSkeleton() }
            { renderFormSkeleton() }
          </>
        ) : (
          <View style={ styles.sectionContainer }>
            <Label text="Download Registration Card" />
            <FlatList
              data={ registrationCard }
              renderItem={ renderRegistrationCard }
              keyExtractor={ ( item, index ) => `regCard-${ index }` }
              ListEmptyComponent={ <EmptyFlatList message={ 'No Registration Card Available' } /> }
              scrollEnabled={ false }
            />
          </View>
        ) }
      </ScrollView>
    </ImageBackground>
  );
};

export default DownloadRegCard;
