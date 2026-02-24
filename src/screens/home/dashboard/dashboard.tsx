import {
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Platform,
  UIManager,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Linking
} from 'react-native';
import React, { useContext, useState, useEffect, useRef } from 'react';
import { getGreeting, handleSignout } from '../../../helpers/helpers';
import { UserData, UserDataContext } from '../../../context/userDataContext';
import { Colors, Icon, Images } from '../../../constant';
import { CommonAlertModal, DrawerScreenWrapper, TextView } from '../../../components/index';
import styles from './dashboard.styles';
import { HomeStackProps } from '../../../@types';
import {
  useNavigation,
  CompositeNavigationProp,
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import Carousel from 'react-native-reanimated-carousel';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import LottieView from 'lottie-react-native';
import VersionCheck from 'react-native-version-check';

// ✅ Merge Stack + Drawer navigation types
type DrawerParamList = {
  Dashboard: undefined;
};

type DashboardScreenNavigationType = CompositeNavigationProp<
  NativeStackNavigationProp<HomeStackProps, 'Dashboard'>,
  DrawerNavigationProp<DrawerParamList, 'Dashboard'>
>;

const bannerImages = [
  { image: Images.img_banner },
  { image: Images.login_Banner },
];

const servicesItems = [
  {
    id: '1',
    title: `My \n Profile`,
    images: Images.ic_user,
    screen: 'Profile',
  },
  {
    id: '2',
    title: `Download \n Forms`,
    images: Images.ic_downloadForm,
    screen: 'DownloadForms',
  },
  {
    id: '3',
    title: 'Download \n Result',
    images: Images.ic_downloadResult,
    screen: 'DownloadResult',
  },
  {
    id: '4',
    title: 'Attendance \n Details',
    images: Images.ic_attendanceDetails,
    screen: 'AttendanceDetails',
  },
  {
    id: '5',
    title: `Fee \n Details`,
    images: Images.ic_feeDetails,
    screen: 'FeeDetails',
  },
  // {
  //   id: '6',
  //   title: `Update \n Info`,
  //   images: Images.ic_updateInfo,
  //   screen: 'UpdatePersonalInfo',
  // },
  {
    id: '7',
    title: `Subject \n Details`,
    images: Images.ic_subjectDetails,
    screen: 'SubjectDetails',
  },
  {
    id: '8',
    title: `Upload \n Documents`,
    images: Images.ic_uploadDoc,
    screen: 'UploadDocs',
  },
  // {
  //   id: '9',
  //   title: `Course \n Program`,
  //   images: Images.ic_courseProgram,
  //   screen: 'CourseProgram',
  // },
];

const sidePanelItems = [
  {
    id: '1',
    title: `Notice \n Board`,
    image: Images.img_noticeBoard,
    screen: 'NoticeBoard',
  },
  {
    id: '2',
    title: `Local \n Weather`,
    image: Images.img_weather,
    screen: 'LocalWeather',
  },
  // {
  //   id: '3',
  //   title: `Poll \n Result`,
  //   image: Images.img_poll,
  //   screen: 'PollResult',
  // },
  // {
  //   id: '4',
  //   title: `View \n Grievance`,
  //   image: Images.img_lodge,
  //   screen: 'ViewGrievance',
  // },
];

const SCROLL_STEP = 200; // pixels per arrow tap

const Home = () => {
  const navigation = useNavigation<DashboardScreenNavigationType>();
  const { setIsLoggedIn, userData } = useContext<UserData>( UserDataContext );

  const { width: screenWidth } = Dimensions.get( 'window' );
  const [ activeIndex, setActiveIndex ] = useState( 0 );
  const [ showAllServices, setShowAllServices ] = useState( false );
    const { showAlert, hideAlert } = CommonAlertModal();

  const signout = async () => {
    handleSignout( setIsLoggedIn );
  };


  useEffect( () => {
    if (
      Platform.OS === 'android' &&
      UIManager.setLayoutAnimationEnabledExperimental
    ) {
      UIManager.setLayoutAnimationEnabledExperimental( true );
    }
  }, [] );

  const listRef = useRef<FlatList<any>>( null );

  const [ layoutWidth ] = useState( 0 );
  const [ contentWidth, setContentWidth ] = useState( 0 );
  const [ offsetX, setOffsetX ] = useState( 0 );

  const isAtStart = offsetX <= 0;
  const isAtEnd = offsetX + layoutWidth >= Math.max( contentWidth - 1, 0 );

  const onContentSizeChange = ( w: number, _h: number ) => {
    setContentWidth( w );
  };

  const onScroll = ( e: NativeSyntheticEvent<NativeScrollEvent> ) => {
    const x = e.nativeEvent.contentOffset.x;
    setOffsetX( x );
  };

  const clampOffset = ( x: number ) => {
    const max = Math.max( 0, contentWidth - layoutWidth );
    return Math.max( 0, Math.min( x, max ) );
  };

  const scrollBy = ( dx: number ) => {
    const next = clampOffset( offsetX + dx );
    listRef.current?.scrollToOffset( { offset: next, animated: true } );
  };


  const renderServices = ( { item }: { item: any } ) => (
    <TouchableOpacity
      onPress={ () => navigation.navigate( item?.screen ) }
      style={ styles.quickLink }
      activeOpacity={ 0.9 }
    >
      <View style={ styles.quickLinkIconContainer }>
        <Image
          source={ item?.images }
          style={ [ styles.imageIcon, { tintColor: Colors.PRIMARY[ 300 ] } ] }
        />
      </View>
      <Text style={ styles.quickLinkTitle }>{ item?.title }</Text>
    </TouchableOpacity>
  );

  const renderSidePanel = ( { item }: { item: any } ) => (
    <TouchableOpacity
      onPress={ () => navigation.navigate( item?.screen ) }
      style={ styles.sidePanelItemContainer }
      activeOpacity={ 0.8 }
    >
      <Image source={ item?.image } style={ styles.sidePanelImage } />
      <Text style={ styles.sidePanelText }>{ item?.title }</Text>
    </TouchableOpacity>
  );

  const numColumns = 4;
  const visibleServices = showAllServices
    ? servicesItems
    : servicesItems.slice( 0, numColumns * 2 );

  // const onToggleSeeAll = () => {
  //   LayoutAnimation.configureNext( LayoutAnimation.Presets.easeInEaseOut );
  //   setShowAllServices( prev => !prev );
  // };


   useEffect( () => {
    handleVersionUpdate();
  }, [] );

  //!For Check App Update
  const handleVersionUpdate = async () => {
    try {
      VersionCheck.needUpdate().then( async res => {
        if ( res?.isNeeded ) {
          showAlert(
            'App update available!',
            'Dear Student you are using old app.Please update it.',
            'Continue',
            () => {
              setTimeout( () => {
                Linking.openURL( res?.storeUrl );
              }, 700 );
            },
          );
        }
      } );
    } catch ( error ) {
      console.log( '==============================', error );
    }
  };
  return (
    <DrawerScreenWrapper>

      <ImageBackground
        source={ Images.img_dashboardBackground }
        style={ { flex: 1 } }
        resizeMode="cover"
      >
        <ScrollView
          contentContainerStyle={ { flexGrow: 1 } }
          showsVerticalScrollIndicator={ false }
        >
          <View style={ styles.mainContainer }>
            {/* Header */ }
            <Image
              source={ Images.img_dashboardBack }
              style={ styles.dashboardBack }
            />
            <View style={ styles.headerContainer }>
              <TouchableOpacity
                style={ styles.logOutBtn }
                onPress={ () => navigation.openDrawer() }
              >
                <Icon
                  name="align-left"
                  family="Feather"
                  color={ Colors.PRIMARY[ 300 ] }
                />
              </TouchableOpacity>

              <View>
                <TextView style={ styles.headertext }>{ getGreeting() }</TextView>
                <TextView style={ styles.headerName }>
                  { userData?.fullname || userData?.user?.fullname }
                </TextView>
              </View>

              <TouchableOpacity style={ styles.logOutBtn } onPress={ signout }>
                <Image source={ Images.ic_logout } style={ styles.logOutImage } />
              </TouchableOpacity>
            </View>

            {/* Banner */ }
            <View style={ styles.bannerContainer }>
              <Carousel
                width={ screenWidth * 0.95 }
                height={ screenWidth * 0.5 }
                autoPlay
                loop
                data={ bannerImages }
                scrollAnimationDuration={ 1500 }
                autoPlayInterval={ 5000 }
                mode="parallax"
                modeConfig={ {
                  parallaxScrollingScale: 0.9,
                  parallaxScrollingOffset: 50,
                } }
                onProgressChange={ ( _, absoluteProgress ) => {
                  setActiveIndex( Math.round( absoluteProgress ) );
                } }
                renderItem={ ( { item } ) => (
                  <View style={ styles.carouselItem }>
                    <Image
                      source={ item.image }
                      style={ styles.carouselImage }
                      resizeMode="cover"
                    />
                  </View>
                ) }
              />
              <View style={ styles.paginationContainer }>
                { bannerImages.map( ( _, index ) => (
                  <View
                    key={ index }
                    style={ [
                      styles.paginationDot,
                      activeIndex === index && styles.paginationDotActive,
                    ] }
                  />
                ) ) }
              </View>
            </View>

            {/* Services */ }
            <View style={ styles.sectionTitleContainer }>
              <TextView style={ styles.sectionTitle }>Services</TextView>
              {/* <TouchableOpacity onPress={ onToggleSeeAll }>
                <TextView style={ styles.seeAllText }>
                  { showAllServices ? 'Show Less' : 'See All' }
                </TextView>
              </TouchableOpacity> */}
            </View>

            <View
              style={ {
                height: showAllServices ? hp( 37 ) : hp( 30 ),
                overflow: 'hidden',
                alignItems: 'center',
              } }
            >
              <FlatList
                data={ visibleServices }
                renderItem={ renderServices }
                numColumns={ numColumns }
                keyExtractor={ item => item.id }
                scrollEnabled={ false }
                contentContainerStyle={ { paddingBottom: 0 } }
              />
            </View>

            {/* Side Panel */ }
            <View style={ styles.sectionTitleContainer }>
              <TextView style={ styles.sectionTitle }>Side panel</TextView>
              { ( !isAtStart || !isAtEnd ) && (
                <TouchableOpacity
                  activeOpacity={ 0.8 }
                  onPress={ () =>
                    scrollBy( !isAtStart ? -SCROLL_STEP : SCROLL_STEP )
                  }
                  style={ styles.scrollButtonLottie }
                >
                  <LottieView
                    source={ require( '../../../assets/lottiesIcon/right_arrow.json' ) }
                    autoPlay
                    loop
                    style={ {
                      width: 24,
                      height: 24,
                      transform: !isAtStart ? [ { scaleX: -1 } ] : [],
                    } }
                  />
                </TouchableOpacity>
              ) }
            </View>

            <FlatList
              data={ sidePanelItems }
              renderItem={ renderSidePanel }
              keyExtractor={ item => item.id }
              horizontal
              showsHorizontalScrollIndicator={ false }
              contentContainerStyle={ { paddingHorizontal: 8 } }
              onContentSizeChange={ onContentSizeChange }
              onScroll={ onScroll }
              scrollEventThrottle={ 16 }
            />
          </View>
        </ScrollView>
      </ImageBackground>

    </DrawerScreenWrapper>
  );
};

export default Home;
