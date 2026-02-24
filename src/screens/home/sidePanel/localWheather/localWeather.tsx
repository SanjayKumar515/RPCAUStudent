import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  ImageBackground,
  FlatList,
  Image,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../../@types';
import { CustomHeader, CommonLoader, EmptyFlatList } from '../../../../components';
import { Images } from '../../../../constant';
import {
  requestLocationPermission,
  reverseGeocode,
} from '../../../../helpers/helpers';
import styles from './localWearher.styles';

type LocalWeatherScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'LocalWeather'
>;

interface Location {
  lat: number;
  lon: number;
}

const LocalWeather = () => {
  const navigation = useNavigation<LocalWeatherScreenNavigationType>();
  const { showLoader, hideLoader } = CommonLoader();

  const [ location, setLocation ] = useState<Location | null>( null );
  const [ weather, setWeather ] = useState<any>( null );
  const [ address, setAddress ] = useState<string>( 'Loading...' );

  // ✅ Stable API URL
  const weatherUrl = useMemo( () => {
    if ( !location ) return null;
    return `https://api.open-meteo.com/v1/forecast?latitude=${ location.lat }&longitude=${ location.lon }&current_weather=true&hourly=relativehumidity_2m&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,weathercode&timezone=auto`;
  }, [ location ] );

  // ✅ Get location only once
  useEffect( () => {
    const getLocation = async () => {
      const hasPermission = await requestLocationPermission();
      if ( !hasPermission ) return;
      showLoader();
      Geolocation.getCurrentPosition(
        async position => {
          const loc = {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          };
          setLocation( loc );

          // Reverse geocode only once
          const addr = await reverseGeocode( loc.lat, loc.lon );
          setAddress( addr?.city ? `${ addr.city }, ${ addr.country }` : 'Unknown' );
          hideLoader();
        },
        error => {
          console.error( 'Error getting location:', error.message );
          hideLoader();
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
      );
    };
    getLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ ] );

  // ✅ Fetch weather only once per location
  useEffect( () => {
    if ( !weatherUrl ) return;
    const fetchWeather = async () => {
      try {
        showLoader();
        const res = await fetch( weatherUrl );
        const data = await res.json();
        setWeather( data );
      } catch ( err ) {
        console.error( 'Error fetching weather:', err );
      } finally {
        hideLoader();
      }
    };
    fetchWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ weatherUrl ] );

  // ✅ Pure function (no re-render issues)
  const getWeatherIcon = ( code: number ) => {
    if ( code === 0 ) return Images.ic_sun;
    if ( [ 1, 2, 3 ].includes( code ) ) return Images.ic_partlycloudy;
    if ( [ 45, 48 ].includes( code ) ) return Images.ic_moderaterain;
    if ( [ 51, 53, 55, 61, 63, 65 ].includes( code ) ) return Images.ic_mist;
    if ( [ 71, 73, 75, 77 ].includes( code ) ) return Images.ic_heavyrain;
    if ( [ 95, 96, 99 ].includes( code ) ) return Images.ic_moderaterain;
    return Images.ic_sun;
  };

  // ✅ Memoized DailyCard
  const DailyCard = React.memo( ( { day, code, max, min }: any ) => (
    <View style={ styles.card }>
      <Text style={ styles.dayText }>{ day }</Text>
      <Image
        source={ getWeatherIcon( code ) }
        style={ { width: 50, height: 50 } }
        resizeMode="contain"
      />
      <Text style={ styles.tempRange }>
        { Math.round( max ) }° / { Math.round( min ) }°
      </Text>
    </View>
  ) );

  return (
      <ImageBackground
        source={ Images.weather_bg }
        style={ styles.background }
        resizeMode="cover"
        blurRadius={ 4 }
      >
        <CustomHeader
          title="Local Weather"
          onBack={ () => navigation.goBack() }
        />

        <View style={ styles.overlay }>
          {/* ✅ Current Weather */ }
          { weather?.current_weather && (
            <View style={ styles.currentContainer }>
              <Text style={ styles.cityText }>{ address }</Text>
              <Text style={ styles.tempText }>
                { Math.round( weather.current_weather.temperature ) }°
              </Text>
              <Image
                source={ getWeatherIcon( weather.daily.weathercode[ 1 ] ) }
                style={ { width: 150, height: 150 } }
                resizeMode="contain"
              />
              <Text style={ styles.descText }>
                { weather.current_weather.weathercode === 0 ? 'Clear' : 'Cloudy' }
              </Text>

              <View style={ styles.infoRow }>
                <Image
                  source={ Images.ic_wind }
                  style={ { width: 25, height: 25 } }
                />
                <Text style={ styles.tempRange }>
                  { weather.current_weather.windspeed } km/h
                </Text>

                <Image
                  source={ Images.ic_drop }
                  style={ { width: 25, height: 25 } }
                />
                <Text style={ styles.tempRange }>
                  { weather.hourly.relativehumidity_2m[ 0 ] }%
                </Text>

                <Image
                  source={ Images.ic_sun }
                  style={ { width: 25, height: 25 } }
                />
                <Text style={ styles.tempRange }>
                  { weather.daily.sunrise[ 0 ].split( 'T' )[ 1 ] }
                </Text>
              </View>
            </View>
          ) }

          {/* ✅ Daily Forecast */ }
          { weather?.daily && (
            <View style={ { marginTop: 30 } }>
              <Text style={ styles.forecastTitle }>Daily Forecast</Text>
              <FlatList
                horizontal
                data={ weather.daily.time }
                keyExtractor={ ( _, index ) => index.toString() }
                showsHorizontalScrollIndicator={ false }
                renderItem={ ( { item, index } ) => (
                  <DailyCard
                    day={ new Date( item ).toLocaleDateString( 'en-US', {
                      weekday: 'short',
                    } ) }
                    code={ weather.daily.weathercode[ index ] }
                    max={ weather.daily.temperature_2m_max[ index ] }
                    min={ weather.daily.temperature_2m_min[ index ] }
                  />
                ) }
                ListEmptyComponent={<EmptyFlatList message='No Local Weather Available'/>}
              />
            </View>
          ) }
        </View>
      </ImageBackground>
  );
};

export default LocalWeather;
