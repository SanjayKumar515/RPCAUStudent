import React, { FC, useContext, useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  ImageBackground,
  Image,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import styles from './changePassword.styles';
import {
  Button,
  CommonAlertModal,
  CommonLoader,
  TextView,
  CustomHeader,
  CustomTextInput,
} from '../../../../components';
import { HomeStackProps } from '../../../../@types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Colors, Images } from '../../../../constant';
import { UserData, UserDataContext } from '../../../../context/userDataContext';
import { UserService } from '../../../../service';
import { handleSignout } from '../../../../helpers/helpers';

type ChangePasswordScreenNavigationType = NativeStackNavigationProp<
  HomeStackProps,
  'ChangePassword'
>;

const ChangePassword: FC = () => {
  const navigation = useNavigation<ChangePasswordScreenNavigationType>();
  const { userData, setIsLoggedIn } = useContext<UserData>( UserDataContext );
  const { showLoader, hideLoader } = CommonLoader();
  const { showAlert, hideAlert } = CommonAlertModal();
  const [ isSecureOld, setIsSecureOld ] = useState<boolean>( true );
  const [ isSecureNew, setIsSecureNew ] = useState<boolean>( true );
  const [ oldPassword, setOldPassword ] = useState<string>( '' );
  const [ oldPasswordInput, setOldPasswordInput ] = useState<string>( '' );
  const [ newPassword, setNewPassword ] = useState<string>( '' );
  const [ confirmPassword, setConfirmPassword ] = useState<string>( '' );
  const [ touched, setTouched ] = useState<{
    oldPwd: boolean;
    newPwd: boolean;
    confirmPwd: boolean;
  }>( { oldPwd: false, newPwd: false, confirmPwd: false } );

  useEffect( () => {
    getOldPassword();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [] );

  const getOldPassword = async () => {
    try {
      showLoader();
      const payload = {
        StoredProcedureName: 'sms_student_mst_Oldpass',
        Parameters: {
          pk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
        },
      };
      await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
        async response => {
          if ( response && response.data ) {
            setOldPassword( response?.data?.Table[ 0 ]?.Password );
            hideLoader();
          } else {
            hideLoader();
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
      hideLoader();
      showAlert(
        'Something went wrong!',
        'An error occurred while fetching the old password. Please try again.',
        'Continue',
        () => hideAlert(),
      );
    }finally{
         hideLoader();
      }
  };
  const handleChangePassword = async () => {
    showLoader();
    try {
      setTouched( {
        oldPwd: true,
        newPwd: true,
        confirmPwd: true,
      } );
      if ( !oldPasswordInput || !newPassword || !confirmPassword ) {
        showAlert(
          'Missing fields',
          'Please fill all the fields.',
          'Continue',
          () => hideAlert(),
        );
        return;
      }
      if ( oldPasswordInput !== oldPassword ) {
        showAlert(
          'Invalid old password',
          'The old password you entered is incorrect.',
          'Continue',
          () => hideAlert(),
        );
        return;
      }
      if ( newPassword !== confirmPassword ) {
        showAlert(
          'Passwords do not match',
          'New password and confirm password must be the same.',
          'Continue',
          () => hideAlert(),
        );
        return;
      }
      if ( newPassword === oldPasswordInput ) {
        showAlert(
          'Use a new password',
          'New password must be different from the old password.',
          'Continue',
          () => hideAlert(),
        );
        return;
      }
      const payload = {
        StoredProcedureName: 'SSSP_Password_Change',
        Parameters: {
          pk_stuid: userData?.pk_stuid || userData?.user?.pk_stuid,
          password: confirmPassword,
        },
      };

      await UserService.commonApiEndpoint( JSON.stringify( payload ) ).then(
        async response => {
          if ( response && response.data ) {
            showAlert(
              'Password Changed Successfully',
              'Your password has been changed successfully.',
              'Continue',
              () => {
                hideAlert();
                handleSignout( setIsLoggedIn );
              },
            );
            hideLoader();
          } else {
            hideLoader();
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
      hideLoader();
      console.log( 'Error in handleChangePassword:', error );
    }finally{
         hideLoader();
      }
  };

  return (
    <TouchableWithoutFeedback onPress={ Keyboard.dismiss }>
      <KeyboardAvoidingView
        style={ { flex: 1 } }
        behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
        keyboardVerticalOffset={ Platform.OS === 'ios' ? 60 : 0 }
      >
        <ScrollView
          style={ { flex: 1 } }
          contentContainerStyle={ { flexGrow: 1 } }
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={ false }
        >
          <ImageBackground
            source={ Images.img_dashboardBackground }
            style={ { flex: 1 } }
            resizeMode="cover"
          >
            <CustomHeader
              title="Change Password"
              onBack={ () => navigation.goBack() }
            />

            <View style={ styles.mainContainer }>
              <Image
                source={ Images.changePasswordImg }
                style={ styles.loginlogo }
              />

              <View style={ styles.namecontainer }>
                <TextView style={ styles.univertyname }>
                  Change Password?
                </TextView>
                <TextView style={ styles.welcometext }>
                  To Reset Your Password, please provide your{ '\n' }Old Password
                  and New Password.
                </TextView>
              </View>

              <View style={ styles.inputContainer }>
                <View style={ styles.inputBody }>
                  <CustomTextInput
                    label="Old Password"
                    placeholder="Enter old password"
                    value={ oldPasswordInput }
                    onChangeText={ text => setOldPasswordInput( text ) }
                    isSecure={ isSecureOld }
                    placeholderTextColor={ Colors.PRIMARY[ 100 ] }
                    touched={ touched.oldPwd }
                    onSecureTextPress={ () => setIsSecureOld( prev => !prev ) }
                  />
                  <CustomTextInput
                    label="New Password"
                    placeholder="Enter new password"
                    value={ newPassword }
                    onChangeText={ text => setNewPassword( text ) }
                    isSecure={ isSecureNew }
                    placeholderTextColor={ Colors.PRIMARY[ 100 ] }
                    touched={ touched.newPwd }
                    onSecureTextPress={ () => setIsSecureNew( prev => !prev ) }
                  />
                  <CustomTextInput
                    label="Confirm Password"
                    placeholder="Re-enter new password"
                    value={ confirmPassword }
                    onChangeText={ text => setConfirmPassword( text ) }
                    placeholderTextColor={ Colors.PRIMARY[ 100 ] }
                    touched={ touched.confirmPwd }
                    matchValue={ newPassword }
                    showMatchStatus={ true }
                    matchErrorText="Passwords do not match"
                  />
                </View>
                <Button
                  title="Change Password"
                  onPress={ handleChangePassword }
                  style={ styles.signinButton }
                />
              </View>
            </View>
          </ImageBackground>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
};

export default ChangePassword;
