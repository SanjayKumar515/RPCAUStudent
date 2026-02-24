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
import styles from './downloadRegPayReceipt.styles';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { openSettings, PERMISSIONS, request } from 'react-native-permissions';
import FileViewer from 'react-native-file-viewer';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';

const timestamp = new Date().getTime();


type DownloadRegPayFormsReceiptScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'DownloadRegPayFormsReceipt'
>;

const DownloadRegPayFormsReceipt = () => {
  const navigation =
    useNavigation<DownloadRegPayFormsReceiptScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const [ regPayReceipt, setRegPayReceipt ] = useState<any>( [] );
  const [ isLoading, setIsLoading ] = useState<boolean>( true );
  const { showAlert, hideAlert } = CommonAlertModal();
  const { showLoader, hideLoader } = CommonLoader();

  useEffect( () => {
    const getRegPayReceipt = async () => {
      try {
        const payload = {
          StoredProcedureName: 'Reg_Filled_PaymentReceipt',
          Parameters: {
            fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          },
        };
        setIsLoading( true );
        await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
          async response => {
            if ( response && response.data ) {
              setRegPayReceipt( response.data?.Table );
              setIsLoading( false );
            } else {
              setIsLoading( false );
              showAlert(
                'No Data Found',
                'There is no registration pay receipt available for this student.',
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
          'An error occurred while fetching the registration pay receipt. Please try again.',
          'Continue',
          () => hideAlert(),
        );
      } finally {
        setIsLoading( false );
      }
    };
    getRegPayReceipt();
  }, [ userData, showAlert, hideAlert ] );



  const downloadPayReceipt = async ( data: any ) => {
    try {
      const payload = {
        StoredProcedureName: 'Registration_PaymentReceipt_Portal',
        Parameters: {
          fk_stuid: data?.pk_sid,
          fk_sessionid: data?.fk_sessionid,
          fk_cycleid: data?.fk_cycleid,
        },
      };
      showLoader();

      const response = await UserService.commonApiEndpoint(
        JSON.stringify( payload ),
      );
      const payReceiptData = response?.data;
      requestPermissionPayReceipt( payReceiptData );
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

  // Request Media Permission & Download Pay Receipt
  const requestPermissionPayReceipt = async ( data: any ) => {
    await request(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.MEDIA_LIBRARY
        : Number( Platform.Version ) >= 33
          ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
          : PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
    ).then( result => {
      if ( result === 'granted' ) {
        createPayReceipt( data );
      } else if ( result === 'blocked' ) {
        createPayReceipt( data );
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

  const createPayReceipt = async ( data: any ) => {
    const feeDetails = data?.Table[ 0 ];
    try {
      showLoader();
      let options = {
        html: `<!DOCTYPE html>
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>PaymentReceipt</title>
<style>
/*this css work on print page default date time and page title print on page */
/*@page { size: auto;  margin: 5mm 5mm; }*/
/*End of this css work on print page default date time and page title print on page */
body {
    font-family:Arial, Helvetica, sans-serif;
    font-size:14px;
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
    border: solid 1px #000;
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
<div style="border:1px solid #000; padding:5px;">
<table width="100%" border="0" cellpadding="10" cellspacing="0">
  <tr>
    <td colspan="3" style="border:1px solid #fff;" align="right"><strong>Student Copy</strong>
    <table width="100%" border="0">
        <tr>
        <td align="center" style="border:1px solid #fff;"><span style="margin:0"><img  style="margin-right:10px;" src=${ Images.logoWithNameUrl } width="80%" height="76"></span></td>
        </tr>
    </table></td>
  </tr>
  <tr>
    <td colspan="3" align="center" style="border-right:1px solid #fff;border-left:1px solid #fff;"><strong>Admission - (${ feeDetails?.ASession })<br/>
      Online Registration Payment Receipt<br/>
    Submitted Date:${ feeDetails?.submitdate } Last Date :${ feeDetails?.lastsubmitdate } Print Date & Time :${ feeDetails?.printdate }</strong></td>
  </tr>
  <tr>
    <td width="48%"><strong>Roll No.</strong></td>
    <td width="4%" align="center"><strong>:</strong></td>
    <td width="48%">${ feeDetails?.rollno } </td>
  </tr>
  <tr>
    <td><strong>Name</strong></td>
    <td align="center"><strong>:</strong></td>
    <td width="22%">${ feeDetails?.fullname } </td>
  </tr>
  <tr>
    <td><strong>Father's Name</strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ feeDetails?.FatherName }</td>
  </tr>
  <tr>
    <td><strong>Mother's Name</strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ feeDetails?.MotherName }</td>
  </tr>
  <tr>
    <td><strong>Degree Cycle</strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ feeDetails?.DegreeYear } </td>
  </tr>
  <tr>
    <td><strong>Subject</strong></td>
    <td align="center">&nbsp;</td>
    <td>${ feeDetails?.SubjectName } </td>
  </tr>
  <tr>
    <td><strong>Paid Amount </strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ feeDetails?.amount } </td>
  </tr>
  <tr>
    <td><strong>Transaction ID / Demand Draft No. </strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ feeDetails?.TxId } </td>
  </tr>
  <tr>
    <td><strong>Payment Date</strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ feeDetails?.paymentdate } </td>
  </tr>
  <tr>
    <td><strong>Payment Status </strong></td>
    <td align="center">&nbsp;</td>
    <td><strong>${ feeDetails?.TxStatus }</strong></td>
  </tr>
  <tr>
    <td><strong>Mobile No.</strong></td>
    <td align="center"><strong>:</strong></td>
    <td>${ feeDetails?.phoneno } </td>
  </tr>
  <tr>
    <td colspan="3" style="border-bottom:1px solid #fff;border-right:1px solid #fff;border-left:1px solid #fff;">I ${ feeDetails?.fullname } hereby declare that I have made online payment for the online Registration fees, for which  details are mentioned above. If at any point of time it is found that the receipt is fake or amount is not  credited in University Account my Registration will be rejected.</td>
  </tr>
  <td colspan="3" style="border-bottom:1px solid #fff;border-right:1px solid #fff;border-left:1px solid #fff;">&nbsp;</td>
  </tr>
  <tr>
    <td style="border-bottom:1px solid #fff;border-right:1px solid #fff;border-left:1px solid #fff;"><strong>
    Date : ${ feeDetails?.printdate }</strong></td>
    <td colspan="2"  style="border-bottom:1px solid #fff;border-right:1px solid #fff;border-left:1px solid #fff;" align="right"><strong>Signature</strong></td>
  </tr>
</table>
</div>
</body>
</html>
`,
        fileName: `RegistrationPayReceipt`,
        directory: 'Documents',
        base64: true,
      };

      let file = await RNHTMLtoPDF.convert( options );
      const pdfFilePath = file.filePath;
      const newFilePath =
        Platform.OS === 'ios'
          ? `${ RNFS.DocumentDirectoryPath }/RegistrationPayReceipt_${ timestamp }.pdf`
          : `${ RNFS.DownloadDirectoryPath }/RegistrationPayReceipt_${ timestamp }.pdf`;
      //@ts-ignore
      await RNFS.moveFile( pdfFilePath, newFilePath );
      hideLoader();
      if ( newFilePath ) {
        showAlert(
          'Download successfully!',
          'Student Registration Pay Receipt download successfully in download folder.',
          'View',
          () => {
            requestToViewPDF( newFilePath );
          },
        );
      } else {
        showAlert(
          'Something went wrong!',
          'There is some issue in dowload Student Course Card Please try again.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in generate Student Course Plan' + error );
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
      console.log( error );

      showAlert(
        'Something went wrong!',
        'There is some issue in view file Please check in your download folder.',
        'Continue',
        () => hideAlert(),
      );
    }
  };

  // Render function for each result item
  const renderRegPayReceipt = ( { item }: { item: any } ) => {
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
          showIcon={ true }
          icon={ Images.ic_pdf }
          title="Download"
          onPress={ () => {
            downloadPayReceipt( item );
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
        title="Registration Payment Receipts"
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
            <Label text="Download Registration Payment Receipt" />
            <FlatList
              data={ regPayReceipt }
              renderItem={ renderRegPayReceipt }
              keyExtractor={ ( item, index ) => `regPay-${ index }` }
              ListEmptyComponent={ <EmptyFlatList message={ 'No Registration Payment Receipt Available' } /> }
              scrollEnabled={ false }
            />
          </View>
        ) }
      </ScrollView>
    </ImageBackground>
  );
};

export default DownloadRegPayFormsReceipt;
