import PushNotification from 'react-native-push-notification';
import { Platform } from 'react-native';

class NotificationService {
  constructor() {
    this.configure();
  }

  configure() {
    PushNotification.configure({
      onRegister: (token) => {
        console.log('TOKEN:', token);
      },
      onNotification: (notification) => {
        console.log('NOTIFICATION:', notification);
      },
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },
      popInitialNotification: true,
      requestPermissions: Platform.OS === 'ios',
    });

    PushNotification.createChannel(
      {
        channelId: 'ghar-default',
        channelName: 'Ghar Notifications',
        channelDescription: 'Default notification channel for Ghar app',
        soundName: 'default',
        importance: 4,
        vibrate: true,
      },
      () => {}
    );
  }

  showLocalNotification(title: string, message: string) {
    PushNotification.localNotification({
      channelId: 'ghar-default',
      title,
      message,
      playSound: true,
      soundName: 'default',
      actions: ['Yes', 'No'],
    });
  }

  scheduleNotification(title: string, message: string, date: Date) {
    PushNotification.localNotificationSchedule({
      channelId: 'ghar-default',
      title,
      message,
      date,
      playSound: true,
      soundName: 'default',
    });
  }

  cancelAllNotifications() {
    PushNotification.cancelAllLocalNotifications();
  }
}

export const notificationService = new NotificationService();