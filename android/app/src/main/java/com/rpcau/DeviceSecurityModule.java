package com.rpcau;

import android.app.Activity;
import android.app.KeyguardManager;
import android.content.Context;
import android.content.Intent;

import androidx.annotation.Nullable;

import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class DeviceSecurityModule extends ReactContextBaseJavaModule implements ActivityEventListener {

    private static final int REQUEST_CODE_CONFIRM_DEVICE_CREDENTIALS = 12345;
    private Promise authPromise;

    public DeviceSecurityModule(ReactApplicationContext reactContext) {
        super(reactContext);
        reactContext.addActivityEventListener(this);
    }

    @Override
    public String getName() {
        return "DeviceSecurity";
    }

    @ReactMethod
    public void getLockType(Promise promise) {
        try {
            KeyguardManager keyguardManager = (KeyguardManager) getReactApplicationContext().getSystemService(Context.KEYGUARD_SERVICE);
            if (keyguardManager != null && keyguardManager.isKeyguardSecure()) {
                promise.resolve("secured");
            } else {
                promise.resolve("none");
            }
        } catch (Exception e) {
            promise.reject("ERROR", e);
        }
    }

    @ReactMethod
    public void verifyPattern(Promise promise) {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity == null) {
            promise.reject("NO_ACTIVITY", "Current activity is null");
            return;
        }

        KeyguardManager keyguardManager = (KeyguardManager) currentActivity.getSystemService(Context.KEYGUARD_SERVICE);

        if (keyguardManager != null && keyguardManager.isKeyguardSecure()) {
            Intent intent = keyguardManager.createConfirmDeviceCredentialIntent(
                    "Verify Identity",
                    "Use your pattern, PIN to continue"
            );

            if (intent != null) {
                authPromise = promise;
                currentActivity.startActivityForResult(intent, REQUEST_CODE_CONFIRM_DEVICE_CREDENTIALS);
            } else {
                promise.reject("INTENT_ERROR", "Failed to create intent");
            }
        } else {
            promise.reject("NOT_SECURED", "Device lock screen is not secured");
        }
    }

    @Override
    public void onActivityResult(Activity activity, int requestCode, int resultCode, @Nullable Intent data) {
        if (requestCode == REQUEST_CODE_CONFIRM_DEVICE_CREDENTIALS && authPromise != null) {
            if (resultCode == Activity.RESULT_OK) {
                authPromise.resolve(true);
            } else {
                authPromise.resolve(false);
            }
            // authPromise = null;
        }
    }

    @Override
    public void onNewIntent(Intent intent) {
        
    }
}
