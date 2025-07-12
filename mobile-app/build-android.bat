@echo off
echo Building Ghar PG Android App...

echo Cleaning previous builds...
cd android
call gradlew clean

echo Building release APK...
call gradlew assembleRelease

echo Build complete! APK location:
echo android\app\build\outputs\apk\release\app-release.apk

pause