import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
  Modal,
  ScrollView,
  StatusBar,
} from 'react-native';
import { WebView } from 'react-native-webview';
import styles from './noticeBoard.styles';
import { useNavigation } from '@react-navigation/native';
import { CommonAlertModal, CommonLoader, CustomHeader, TextView } from '../../../../components';
import { Colors, Fonts, Icon, Images } from '../../../../constant';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { UserService } from '../../../../service';

const { width, height } = Dimensions.get( 'screen' );

const colors = [ '#866fdf', '#71c990', '#cf679d', '#e2c468', '#65a0bb' ];

const NoticeBoard = () => {
  const navigation = useNavigation();
  const [ noticeListData, setNoticeListData ] = useState<any>( [] );
  const [ selectedNotice, setSelectedNotice ] = useState<any>( null );
  const { showAlert, hideAlert } = CommonAlertModal();
  const { showLoader, hideLoader } = CommonLoader();



  useEffect( () => {
    getNoticeList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [] );

  const getNoticeList = async () => {
    try {
      const payload = {
        StoredProcedureName: "Stu_Notification_ForGrid",
        Parameters: {
        },
      };
      await UserService.commonApiEndpoint( payload ).then( async response => {
        showLoader();
        try {
          if ( response.data ) {
            setNoticeListData( response?.data?.Table );
            hideLoader();
          } else {
            showAlert(
              'No Data Found',
              'There is no major paper available for this student.',
              'Continue',
              () => hideAlert(),
            );
            hideLoader();
          }
        } catch ( error ) {
          showAlert(
            'No Data Found',
            'There is no major paper available for this student.',
            'Continue',
            () => hideAlert(),
          );
          hideLoader();
          console.log( 'Error in getting notice:', error );
        }
      } );
    } catch ( error ) {
      console.log( 'Error in getting notice:', error );

    } finally {
      hideLoader();
    }

  };

  const AnnouncementData = ( { item, index }: { item: any, index: number } ) => {
    return (
      <View style={ { marginTop: 12 } }>
        <TouchableOpacity
          activeOpacity={ 0.9 }
          onPress={ () => setSelectedNotice( item ) }
          style={ styles.card }
        >
          <View style={ styles.content }>
            <View style={ styles.textContainer }>
              <View style={ { padding: hp( 0.6 ) } }>
                <Icon
                  family="AntDesign"
                  name="infocirlceo"
                  color={ Colors.PRIMARY[ 100 ] }
                  size={ 12 }
                />
              </View>
              <TextView style={ [ styles.title ] }>{ item.subject }</TextView>
            </View>

            {/* 🟡 NEW badge for top 4 notices */ }
            { item.highlight && (
              <View
                style={ {
                  position: 'absolute',
                  bottom: hp( 0.2 ),
                  right: wp( 5 ),
                  backgroundColor: 'transparent',
                  paddingHorizontal: wp( 2 ),
                  paddingVertical: hp( 0.2 ),
                  borderRadius: 6,
                  zIndex: 1,
                } }
              >
                <TextView
                  style={ {
                    fontSize: 10,
                    color: 'red',
                    fontFamily: Fonts.SemiBold,
                  } }
                >
                  New
                </TextView>
              </View>
            ) }


          </View>
          <View style={ {
            position: 'absolute', right: 0, height: '100%',
            backgroundColor: colors[ index ], width: 5, borderTopRightRadius: wp( 3 ), borderBottomRightRadius: wp( 3 ),
          } } />
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { width: width, height: height } }
    >
      <View style={ styles.container }>
        <CustomHeader title="Notice Board" onBack={ () => navigation.goBack() } />
        <ScrollView
          contentContainerStyle={ { paddingBottom: hp( 17 ) } }
          showsVerticalScrollIndicator={ false }
        >
          <FlatList
            data={ noticeListData }
            renderItem={ AnnouncementData }
            keyExtractor={ ( item, index ) => index.toString() }
            scrollEnabled={ false }
            showsVerticalScrollIndicator={ false }


          />
        </ScrollView>
      </View>

      {/* 🧾 Modal for notice content */ }
      { selectedNotice && (
        <Modal
          animationType="slide"
          transparent={ false }
          visible={ Boolean( selectedNotice ) }
          onRequestClose={ () => {
            setSelectedNotice( null );
          } }
        >
          <View style={ { flex: 1 } }>
            <StatusBar
              translucent={ true }
              backgroundColor={ 'transparent' }
              barStyle="light-content"
            />
            <CustomHeader
              title="Notice Details"
              onBack={ () => setSelectedNotice( null ) }
              style={ { paddingTop: 0 } }
            />

            <WebView
              originWhitelist={ [ '*' ] }
              source={ {
                html: `${ selectedNotice?.description }`,
              } }
              style={ { flex: 1, margin: 4 } }
              startInLoadingState
            />

          </View>
        </Modal>
      ) }
    </ImageBackground>
  );
};

export default NoticeBoard;
