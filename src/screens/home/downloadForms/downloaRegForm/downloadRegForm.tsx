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
import styles from './downloadRegForm.styles';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { openSettings, PERMISSIONS, request } from 'react-native-permissions';
import FileViewer from 'react-native-file-viewer';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';

const timestamp = new Date().getTime();

type DownloadRegFormsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'DownloadRegForms'
>;

const DownloadRegForms = () => {
  const navigation = useNavigation<DownloadRegFormsScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const [ regData, setRegData ] = useState<any>( [] );
  const [ isLoading, setIsLoading ] = useState<boolean>( true );
  const { showAlert, hideAlert } = CommonAlertModal();
  const { showLoader, hideLoader } = CommonLoader();

  useEffect( () => {
    const getRegDetails = async () => {
      try {
        setIsLoading( true );
        const payload = {
          StoredProcedureName: 'Student_AdmissionLetter',
          Parameters: {
            fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };
        const response = await UserService.commonApiEndpoint(
          JSON.stringify( payload ),
        );
        setRegData( response.data?.Table );
        setIsLoading( false );
      } catch ( error ) {
        console.log( 'Error in getting profile data:', error );
        setIsLoading( false );
      }
    };
    getRegDetails();
  }, [ userData ] );



  const downloadRegPdf = async ( pdfPath: any ) => {
    await request(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.MEDIA_LIBRARY
        : Number( Platform.Version ) >= 33
          ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
          : PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
    ).then( permission => {
      if ( permission === 'granted' ) {
        createRegForm( pdfPath );
      } else if ( permission === 'blocked' ) {
        createRegForm( pdfPath );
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

  //Download PDF
  const createRegForm = async ( data: any ) => {
    try {
      showLoader();
      let options = {
        html: `<!DOCTYPE html>
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Admission Letter</title>
<style>
/*this css work on print page default date time and page title print on page */
/*@page { size: auto;  margin: 5mm 5mm; }*/
/*End of this css work on print page default date time and page title print on page */
body {
	/*font-family:Arial, Helvetica, sans-serif;*/
	font-size:16px;
	line-height:22px;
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
    padding: 2px;
    border-collapse: collapse;
    border: solid 0px #000;
}
/* this css work on page break to next page */
@media print {
	table { page-break-inside:auto }
	tr { page-break-inside:avoid; page-break-after:auto }
}
/* End of this css work on page break to next page */
</style>
</head>

<body>
<table width="100%" border="0" cellpadding="10" cellspacing="0">
  <tr>
    <td align="right">
    <table width="100%" border="0">
        <tr>
        <td align="center" style="border:1px solid #fff;"><img src=${ Images.logoUrlImage } width="117" height="104"><br/>
          <strong><span style="font-size:25px;">Dr. Rajendra Prasad Central Agricultural University</span><br/>
<span style="font-size:20px;">Pusa, Samastipur – 848125, Bihar, India         </span> </strong></td>
        </tr>
    </table></td>
  </tr>
  <tr>
    <td>To,<br/>
      ${ data?.CandidateName }, </td>
  </tr>
  <tr>
    <td>&nbsp;</td>
  </tr>
  <tr>
    <td>Subject: <em><strong>Admission Confirmation Letter </strong></em></td>
  </tr>
  <tr>
    <td>&nbsp;</td>
  </tr>
  <tr>
    <td>Dear Student, </td>
  </tr>
  <tr>
    <td>&nbsp;</td>
  </tr>
  <tr>
  	<td>We want to congratulate and inform you that you have been provisionally admitted for the course -  <strong> ${ data?.Course }</strong> of this university under the college <strong>${ data?.College }</strong> You have been  allotted Roll No. <strong>${ data?.rollno }</strong> . and you are requested to contact the concerned department/college for  further process. For the classes, you are advised to keep visiting university website  <span style="font-size:18px;">(http://www.rpcau.ac.in)</span> and remain in touch with the concerned  department/ college. </td>
  </tr>
  <tr>
  <td>&nbsp;</td>
  </tr>
  <tr>
  	<td>Further, you are also requested to update your profile on the student portal with your latest passport size  photograph. </td>
  </tr>
  <tr>
  <td><br/><br/></td>
  </tr>
  <tr>
  	<td><strong>REGISTRAR</strong></td>
  </tr>
  <tr>
  <td>&nbsp;<br/></td>
  </tr>
  <tr>
  	<td style="color:#666666;">(This is system generated letter and no signatures are required) </td>
  </tr>
</table>
</body>
</html>
`,
        fileName: `AdmissionLetter`,
        directory: 'Documents',
        base64: true,
      };

      let file = await RNHTMLtoPDF.convert( options );
      const pdfFilePath = file.filePath;
      const newFilePath =
        Platform.OS === 'ios'
          ? `${ RNFS.DocumentDirectoryPath }/AdmissionLetter_${ timestamp }.pdf`
          : `${ RNFS.DownloadDirectoryPath }/AdmissionLetter_${ timestamp }.pdf`;
      //@ts-ignore
      await RNFS.moveFile( pdfFilePath, newFilePath );
      hideLoader();
      if ( newFilePath ) {
        showAlert(
          'Download successfully!',
          'Student Admission letter download successfully in download folder.',
          'View',
          () => {
            requestToViewPDF( newFilePath );
          },
        );
      } else {
        showAlert(
          'Something went wrong!',
          'There is some issue in dowload Admission letter Card Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in generate Admission letter' + error );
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
      console.log( 'error', error );
      showAlert(
        'Something went wrong!',
        'There is some issue in view file Please check in your download folder.',
        'Continue',
        () => hideAlert(),
      );
    }
  };

  // Render function for each result item
  const renderRegDetails = ( { item }: { item: any } ) => {
    return (
      <View style={ styles.textBodyContainer }>
        <FloatingText
          value={ item?.Degree }
          label={ `Degree` }
          iconType={ 'FontAwesome' }
          iconName={ 'graduation-cap' }
          multiline={ true }
        />
        <FloatingText
          value={ item?.fullname }
          label={ 'Student Name' }
          iconType={ 'FontAwesome' }
          iconName={ 'user' }
          multiline={ true }
        />
        <FloatingText
          value={ item?.rollno }
          label={ 'Roll Number' }
          iconType={ 'MaterialCommunityIcons' }
          iconName={ 'book-education' }
          multiline={ true }
        />

        <Button
          style={ styles.button }
          showIcon={ true }
          icon={ Images.ic_pdf }
          showfileSize={ true }
          pdfFileSize={ '50 KB' }
          title="Download"
          onPress={ () => {
            downloadRegPdf( item );
          } }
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
        title="Admission Letter"
        onBack={ () => navigation.goBack() }
      />

      <ScrollView
        contentContainerStyle={ { paddingBottom: hp( 4 ) } }
        showsVerticalScrollIndicator={ false }
      >
        { isLoading ? (
          <>{ renderFormSkeleton() }</>
        ) : (
          <View style={ styles.sectionContainer }>
            <Label text="Download Admission Letter" />
            <FlatList
              data={ regData }
              renderItem={ renderRegDetails }
              keyExtractor={ ( item, index ) => `admFee-${ index }` }
              ListEmptyComponent={ <EmptyFlatList message={ 'No Admission Letter Available' } /> }
              scrollEnabled={ false }
            />
          </View>
        ) }
      </ScrollView>
    </ImageBackground>
  );
};

export default DownloadRegForms;
