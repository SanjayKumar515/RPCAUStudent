import React, { FC, useRef, useEffect, useState } from 'react';
import {
  TextInput,
  View,
  Animated,
  Easing,
  TouchableOpacity,
  Image,
  ImageProps,
  KeyboardTypeOptions,
  ReturnKeyTypeOptions,
} from 'react-native';
import TextView from '../TextView/textView';
import styles from './styles';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Colors } from '../../constant';
import { FormikErrors, FormikTouched } from 'formik';
import Icon from 'react-native-vector-icons/Feather'; 

interface TextInputProps {
  value?: string;
  onChangeText: (text: string) => void;
  label?: string | null;
  editable?: boolean;
  returnKeyType?: ReturnKeyTypeOptions;
  isSecure?: boolean;
  style?: any;
  isRequired?: boolean;
  onSecureTextPress?: () => void;
  error?: FormikErrors<string> | any;
  touched?: FormikTouched<boolean> | any;
  keyboardType?: KeyboardTypeOptions | undefined;
  maxLength?: number;
  pointerEvents?: 'box-none' | 'none' | 'box-only' | 'auto' | undefined;
  isMultiline?: boolean;
  lefticon?: ImageProps;
  placeholder?: string;
  compareWith?: string;
  compareErrorMessage?: string;
}

const BordertextInput: FC<TextInputProps> = ({
  label,
  value,
  style,
  onChangeText,
  editable,
  returnKeyType,
  isSecure,
  isRequired,
  onSecureTextPress,
  error,
  touched,
  keyboardType,
  maxLength,
  pointerEvents,
  isMultiline,
  placeholder,
  lefticon,
  compareWith,
  compareErrorMessage,
}) => {
  const inputRef = useRef<TextInput>(null);
  const animatedValue = useRef(new Animated.Value(0));
  const [localError, setLocalError] = useState<string | null>(null);

  const returnAnimatedTitleStyles = {
    transform: [
      {
        translateY: animatedValue.current.interpolate({
          inputRange: [0, 1],
          outputRange: [value ? 3 : 22, 0],
          extrapolate: 'clamp',
        }),
      },
    ],
  };

  const onFocus = () => {
    Animated.timing(animatedValue.current, {
      toValue: 1,
      duration: 150,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
      useNativeDriver: false,
    }).start();
  };

  const onBlur = () => {
    if (!value) {
      Animated.timing(animatedValue.current, {
        toValue: 0,
        duration: 150,
        easing: Easing.bezier(0.4, 0, 0.2, 1),
        useNativeDriver: false,
      }).start();
    }

    // ✅ Confirm password comparison logic
    if (compareWith !== undefined && value !== compareWith) {
      setLocalError(compareErrorMessage || 'Passwords do not match');
    } else {
      setLocalError(null);
    }
  };

  return (
    <View style={[style, { paddingBottom: 10 }]}>
      {lefticon && (
        <View style={styles.lefticon}>
          <Image
            source={lefticon}
            style={{
              tintColor: (error && touched) || localError ? Colors.ERROR[100] : Colors.PRIMARY[100],
              width: 23,
              height: 22,
              top: hp(1.2),
              resizeMode: 'contain',
            }}
          />
        </View>
      )}
      <TextInput
        style={[
          styles.input,
          {
            borderBottomWidth: 1,
            borderBottomColor:
              (error && touched) || localError ? Colors.ERROR[100] : Colors.PRIMARY[100],
            width: wp(80),
          },
          onSecureTextPress && {
            width: wp(80),
            height: isMultiline ? hp(20) : hp(6),
          },
        ]}
        ref={inputRef}
        value={value}
        onBlur={onBlur}
        onFocus={onFocus}
        placeholder={placeholder}
        multiline={isMultiline}
        autoCapitalize="none"
        autoCorrect={false}
        pointerEvents={pointerEvents}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        secureTextEntry={isSecure}
        returnKeyType={returnKeyType}
        placeholderTextColor={Colors.PRIMARY[400]}
        editable={editable}
        maxLength={maxLength}
      />
      {onSecureTextPress && (
        <TouchableOpacity style={styles.secureBtn} onPress={onSecureTextPress}>
         <Icon
              name={isSecure ? 'eye-off' : 'eye'}
              size={18}
              color={Colors.PRIMARY[400]}
            />
        </TouchableOpacity>
      )}
      {(error && touched && <TextView style={styles.error}>{error}</TextView>) ||
        (localError && <TextView style={styles.error}>{localError}</TextView>)}
    </View>
  );
};

export default BordertextInput;
