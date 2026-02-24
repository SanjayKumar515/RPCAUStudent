import {
  View,
  Text,
  ImageBackground,
  Image,
  TouchableOpacity,
  FlatList,
  Modal,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import {
  CommonLoader,
  CustomHeader,
  TextView,
  FullScreenView,
  Button,
  CommonImagePicker,
  ImagePickerModal,
  CommonAlertModal,
} from '../../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';
import { Colors, Icon, Images } from '../../../constant';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import { UserService } from '../../../service';
import styles from './uploadDocs.styles';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

type UploadDocsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'UploadDocs'
>;

type PendingUpload = { uri: string; docType: 'PHO' | 'SIG' };

const UploadDocs = () => {
  const navigation = useNavigation<UploadDocsScreenNavigationType>();
  const { userData } = useContext<UserData>( UserDataContext );
  const { showAlert, hideAlert } = CommonAlertModal();
  const { showLoader, hideLoader } = CommonLoader();

  const [ uploadedDocs, setUploadedDocs ] = useState<any>( null );
  const [ selectedImage, setSelectedImage ] = useState<string | null>( null );
  const [ isLoading, setIsLoading ] = useState( false );
  const [ isPickerVisible, setIsPickerVisible ] = useState( false );
  const [ selectedDocType, setSelectedDocType ] = useState<'PHO' | 'SIG' | null>(
    null,
  );

  // Local previews keyed by docType so UI updates instantly before server responds
  const [ localPreviews, setLocalPreviews ] = useState<
    Record<'PHO' | 'SIG', string>
  >( {} as any );

  // Preview-before-upload modal
  const [ pendingUpload, setPendingUpload ] = useState<PendingUpload | null>(
    null,
  );

  useEffect( () => {
    getUploadedDocs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [] );

  const getUploadedDocs = async () => {
    try {
      const payload = {
        StoredProcedureName: 'ACD_StudentDocuments_Dtl_Upload',
        Parameters: {
          fk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
        },
      };
      setIsLoading( true );

      const response = await UserService.commonApiEndpoint( payload );
      if ( response?.data ) {
        setUploadedDocs( response.data );
      } else {
        showAlert(
          'No Data Found',
          'There is no supporting paper available for this student.',
          'Continue',
          () => hideAlert(),
        );
      }
    } catch ( error ) {
      console.log( 'Error in getting docs:', error );
    } finally {
      setIsLoading( false );
    }
  };
  const openUploadDocImagePicker = () => setIsPickerVisible( true );

  const handleImagePicker = async ( from: 'Camera' | 'Gallery' ) => {
    setIsPickerVisible( false );
    try {
      const image: any = await CommonImagePicker( from, 1, false );
      if ( image?.path && selectedDocType ) {
        // 1) Show inline local preview in the list immediately
        setLocalPreviews( prev => ( { ...prev, [ selectedDocType ]: image.path } ) );

        // 2) Open preview modal for confirm/cancel
        setPendingUpload( {
          uri: image.path,
          docType: selectedDocType as 'PHO' | 'SIG',
        } );
      }
    } catch ( error: any ) {
      console.warn( 'Image pick error:', error?.message );
    }
  };

  const updateStudentDocs = async (
    docType: 'PHO' | 'SIG',
    localUri: string,
  ) => {
    try {
      showLoader();
      const fileName = localUri.split( '/' ).pop() || '';

      const payload = {
        StoredProcedureName: 'ACD_StudentDocuments_Dtl_Update',
        Parameters: {
          xmlDoc: {
            Data: JSON.stringify( {
              Doc: [
                {
                  type: docType, // PHO / SIG
                  name: `${ docType }-${ Date.now() }-${ fileName }`, // file name only
                  stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
                  ipaddress: '::1',
                  fk_typeid: docType === 'PHO' ? '1' : '2',
                },
              ],
            } ),
            CollectionName: 'Pa_Uploaded_Document',
          },
        },
      };

      console.log( 'Update Payload:', payload );

      await UserService.commonApiEndpoint( payload );
      await getUploadedDocs();
      setLocalPreviews( prev => {
        const next = { ...prev };
        delete next[ docType ];
        return next;
      } );
    } catch ( error ) {
      console.error( 'Error in updating docs:', error );
    } finally {
      hideLoader();
    }
  };

  const renderSkeletonLoader = () => (
    <View style={ styles.section }>
      <SkeletonPlaceholder
        backgroundColor={ Colors.PRIMARYRGB[ 100 ] }
        highlightColor={ Colors.PRIMARY[ 800 ] }
        speed={ 800 }
      >
        <View style={ styles.labelRow }>
          <View style={ { width: wp( 55 ), height: hp( 3 ), borderRadius: 20 } } />
          <View
            style={ {
              width: wp( 15 ),
              height: hp( 3 ),
              borderRadius: 20,
              marginRight: wp( 4 ),
            } }
          />
        </View>
        <View
          style={ {
            height: hp( 27 ),
            width: wp( 90 ),
            borderRadius: 20,
            overflow: 'hidden',
          } }
        />
      </SkeletonPlaceholder>
    </View>
  );

  const renderItem = ( { item }: { item: any } ) => {
    const docType: 'PHO' | 'SIG' =
      item?.description?.toUpperCase() === 'SIGNATURE' ? 'SIG' : 'PHO';

    // Prefer local preview if present; otherwise server URL
    const imageUri = localPreviews[ docType ] || item?.IconFullPath;
    console.log( "imageUri", imageUri );


    return (
      <View style={ styles.section }>
        <View style={ styles.labelRow }>
          <TextView style={ styles.label }>{ item?.description }</TextView>
          { item?.IconFullPath && (
            <TouchableOpacity
              style={ styles.viewButton }
              onPress={ () => setSelectedImage( item?.IconFullPath ) }
            >
              <Text style={ styles.viewText }>View</Text>
            </TouchableOpacity>
          ) }
        </View>

        <View
          style={
            item?.description?.toUpperCase() === 'SIGNATURE'
              ? styles.uploadBoxSignature
              : styles.uploadBox
          }
        >
          <Image
            source={
              imageUri
                ? { uri: imageUri }
                : item?.description?.toUpperCase() === 'SIGNATURE'
                  ? Images.ic_uploadSignature
                  : Images.ic_noImage
            }
            style={
              item?.description?.toUpperCase() === 'SIGNATURE'
                ? styles.uploadIcon
                : styles.uploadImage
            }
            resizeMode="contain"
          />

          {/* Edit button */ }
          {/* <TouchableOpacity
            style={ styles.editButton }
            onPress={ () => {
              setSelectedDocType( docType );
              openUploadDocImagePicker();
            } }
          >
            <Icon name="edit" family="Feather" color={ Colors.PRIMARY[ 300 ] } />
          </TouchableOpacity> */}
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
        title="Document Upload"
        onBack={ () => navigation.goBack() }
      />

      { isLoading ? (
        renderSkeletonLoader()
      ) : (
        <View>
          <FlatList
            data={ uploadedDocs?.Table || [] }
            keyExtractor={ ( _, index ) => index.toString() }
            renderItem={ renderItem }
            contentContainerStyle={ { paddingBottom: hp( 2 ) } }
          />
          {/* 
            <Button
              onPress={() => {
                setSelectedDocType('PHO'); // default new doc as photo if adding fresh
                openUploadDocImagePicker();
              }}
              title={'Upload More Document'}
              buttonWidth={wp(90)}
            /> */}

          {/* Existing fullscreen viewer for server images */ }
          <FullScreenView
            visible={ !!selectedImage }
            imageUrl={ selectedImage || '' }
            onClose={ () => setSelectedImage( null ) }
          />
        </View>
      ) }

      {/* Camera/Gallery chooser */ }
      <ImagePickerModal
        visible={ isPickerVisible }
        onClose={ () => setIsPickerVisible( false ) }
        onSelect={ handleImagePicker }
      />

      {/* Preview-before-upload modal */ }
      <Modal visible={ !!pendingUpload } transparent animationType="fade">
        <View style={ styles.modalMainView }>
          <View style={ styles.modalImagePreview }>
            { pendingUpload?.uri ? (
              <Image
                source={ { uri: pendingUpload.uri } }
                style={ { width: wp( 80 ), height: hp( 40 ), borderRadius: 12 } }
                resizeMode="contain"
              />
            ) : null }

            <View style={ styles.modalButtonRow }>
              <Button
                title="Cancel"
                buttonWidth={ wp( 40 ) }
                onPress={ () => {
                  // Revert inline local preview for this docType
                  if ( pendingUpload ) {
                    setLocalPreviews( prev => {
                      const next = { ...prev };
                      delete next[ pendingUpload.docType ];
                      return next as Record<'PHO' | 'SIG', string>;
                    } );
                  }
                  setPendingUpload( null );
                } }
              />
              <Button
                title="Upload"
                buttonWidth={ wp( 40 ) }
                onPress={ () => {
                  if ( pendingUpload ) {
                    updateStudentDocs(
                      pendingUpload.docType,
                      pendingUpload.uri,
                    );
                  }
                  setPendingUpload( null );
                } }
              />
            </View>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
};

export default UploadDocs;
