# Ember Oath (Android)

## Build the APK on GitHub
1. Create a new repository on github.com.
2. Upload these files, keeping the folders as they are (including `.github`).
   Shortcut: upload only `EmberOath-android.zip`, then use **Add file > Create new file**,
   name it `.github/workflows/android.yml` and paste in the contents of `android.yml`.
3. Open the **Actions** tab and wait for "Build Android APK" to finish.
4. Open the run and download **ember-oath-apk** under Artifacts. Unzip it to get `app-debug.apk`.
5. Copy the APK to your phone, open it and allow installing from that source.

## Changing the game
Edit `www/index.html` and push. (If you used the zip shortcut, upload a new zip instead.)

## Notes
- This is a debug build for your own phones, not a Play Store release.
- Each build is signed with a new debug key, so uninstall the old app before installing a new one.
- The spoken announcer may be silent: Android's WebView does not support browser speech.
