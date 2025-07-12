@echo off
echo Setting up Android environment variables...

REM Set ANDROID_HOME to the default SDK location
set ANDROID_HOME=C:\Users\joost\AppData\Local\Android\Sdk

REM Set JAVA_HOME to the downloaded JDK
set JAVA_HOME=C:\Users\joost\AppData\Local\Android\jdk-11.0.2

REM Add Android tools to PATH
set PATH=%ANDROID_HOME%\tools;%ANDROID_HOME%\platform-tools;%JAVA_HOME%\bin;%PATH%

REM Set environment variables persistently
setx ANDROID_HOME "%ANDROID_HOME%"
setx JAVA_HOME "%JAVA_HOME%"
setx PATH "%PATH%"

echo Android environment variables set!
echo.
echo ANDROID_HOME: %ANDROID_HOME%
echo JAVA_HOME: %JAVA_HOME%
echo.
echo Please restart your terminal for changes to take effect.
echo.
echo Next steps:
echo 1. Open Android Studio from: C:\Users\joost\AppData\Local\Android\android-studio\bin\studio64.exe
echo 2. Complete the Android Studio setup wizard
echo 3. Install Android SDK and create a virtual device
echo 4. Come back and run: npm run android
pause