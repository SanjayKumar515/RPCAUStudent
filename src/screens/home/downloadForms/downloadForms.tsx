import {
  View,
  ImageBackground,
  ScrollView,
  FlatList,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import React, { useState } from 'react';
import { HomeStackProps } from '../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { CustomHeader, EmptyFlatList } from '../../../components';
import { Images, Colors } from '../../../constant';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import styles from './downloadForms.styles';
import Carousel from 'react-native-reanimated-carousel';

type DownloadFormsScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'DownloadForms'
>;

const bannerImages = [
  {
    image: Images.img_banner,
  },
  {
    image: Images.login_Banner,
  },
];

const downloadItems = [
  {
    id: '1',
    title: `Registration \n Pay Receipt`,
    images: Images.ic_registrationForm,
    screen: 'DownloadRegPayFormsReceipt',
  },
  {
    id: '2',
    title: `Registration \n Card`,
    images: Images.ic_downloadForm,
    screen: 'DownloadRegCard',
  },
  {
    id: '3',
    title: `Admission \n Fee Details`,
    images: Images.ic_downloadResult,
    screen: 'DownloadFeeDetails',
  },

  {
    id: '4',
    title: `PG \n Forms`,
    images: Images.ic_attendanceDetails,
    screen: 'DownloadPgForms',
  },
  {
    id: '5',
    title: `Admission \n Letter`,
    images: Images.ic_feeDetails,
    screen: 'DownloadRegForms',
  },
];

const DownloadForms = () => {
  const navigation = useNavigation<DownloadFormsScreenNavigationType>();
  const { width: screenWidth } = Dimensions.get( 'window' );
  const [ activeIndex, setActiveIndex ] = useState( 0 );

  const renderDownloadItems = ( { item }: { item: any } ) => {
    return (
      <TouchableOpacity
        onPress={ () => {
          navigation.navigate( item?.screen );
        } }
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
  };

  return (
    <ImageBackground
      source={ Images.img_dashboardBackground }
      style={ { flex: 1 } }
      resizeMode="cover"
    >
      <CustomHeader
        title="Download Forms"
        onBack={ () => navigation.goBack() }
      />

      {/* Banner */ }
      {/* ✅ Enhanced Banner Carousel */ }
      <View style={ styles.bannerContainer }>
        <Carousel
          width={ screenWidth * 0.95 }
          height={ screenWidth * 0.5 }
          autoPlay={ true }
          loop={ true }
          data={ bannerImages }
          scrollAnimationDuration={ 1500 }
          autoPlayInterval={ 5000 }
          mode="parallax"
          modeConfig={ {
            parallaxScrollingScale: 0.9,
            parallaxScrollingOffset: 50,
          } }
          onProgressChange={ ( offsetProgress, absoluteProgress ) => {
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

      <ScrollView
        contentContainerStyle={ { paddingBottom: hp( 4 ) } }
        showsVerticalScrollIndicator={ false }
      >
        <FlatList
          data={ downloadItems }
          renderItem={ renderDownloadItems }
          numColumns={ 4 }
          keyExtractor={ item => item.id }
          scrollEnabled={ false }
          ListEmptyComponent={ <EmptyFlatList /> }
        />
      </ScrollView>
    </ImageBackground>

  );
};

export default DownloadForms;
