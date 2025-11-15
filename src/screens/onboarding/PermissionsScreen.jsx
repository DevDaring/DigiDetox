import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView, Alert} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch} from 'react-redux';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import CustomButton from '../../components/ui/CustomButton';
import Card from '../../components/ui/Card';
import {setPermission} from '../../store/slices/userSlice';
import theme from '../../config/theme';

const PermissionsScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const [permissionsGranted, setPermissionsGranted] = useState({
    appUsage: false,
    notifications: false,
  });

  const requestAppUsagePermission = async () => {
    // Simulate permission request
    // In real app, use react-native-permissions
    Alert.alert(
      'App Usage Tracking',
      'DigiDetox needs access to your app usage data to provide personalized insights. Your privacy is our priority - all data stays on your device.',
      [
        {
          text: 'Allow',
          onPress: () => {
            setPermissionsGranted(prev => ({...prev, appUsage: true}));
            dispatch(
              setPermission({key: 'appUsageGranted', value: true}),
            );
          },
        },
        {text: 'Not Now', style: 'cancel'},
      ],
    );
  };

  const requestNotificationPermission = async () => {
    Alert.alert(
      'Gentle Reminders',
      'Allow DigiDetox to send you calm, supportive notifications to help you stay on track.',
      [
        {
          text: 'Allow',
          onPress: () => {
            setPermissionsGranted(prev => ({...prev, notifications: true}));
            dispatch(
              setPermission({key: 'notificationsGranted', value: true}),
            );
          },
        },
        {text: 'Not Now', style: 'cancel'},
      ],
    );
  };

  const handleContinue = () => {
    navigation.navigate('Assessment');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.info]}
        animated={true}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.emoji}>🔐</Text>
            <Text style={styles.title}>A Few Permissions</Text>
            <Text style={styles.subtitle}>
              To provide you with personalized insights and support
            </Text>
          </View>

          <View style={styles.permissions}>
            <PermissionCard
              emoji="📱"
              title="App Usage Data"
              description="Track your screen time to provide meaningful insights and celebrate your progress"
              required={true}
              granted={permissionsGranted.appUsage}
              onRequest={requestAppUsagePermission}
            />

            <PermissionCard
              emoji="🔔"
              title="Gentle Notifications"
              description="Receive calm, supportive reminders to help you maintain healthy digital habits"
              required={false}
              granted={permissionsGranted.notifications}
              onRequest={requestNotificationPermission}
            />
          </View>

          <View style={styles.privacy}>
            <Text style={styles.privacyTitle}>🛡️ Your Privacy Matters</Text>
            <Text style={styles.privacyText}>
              All your data stays on your device. We never collect, share, or
              sell your personal information.
            </Text>
          </View>

          <View style={styles.footer}>
            <CustomButton
              title="Continue"
              onPress={handleContinue}
              variant="primary"
              size="large"
              fullWidth
              disabled={!permissionsGranted.appUsage}
            />
            <Text style={styles.note}>
              You can always change these in Settings
            </Text>
          </View>
        </ScrollView>
      </AnimatedBackground>
    </SafeAreaView>
  );
};

const PermissionCard = ({
  emoji,
  title,
  description,
  required,
  granted,
  onRequest,
}) => (
  <Card style={styles.permissionCard}>
    <View style={styles.permissionHeader}>
      <Text style={styles.permissionEmoji}>{emoji}</Text>
      <View style={styles.permissionInfo}>
        <Text style={styles.permissionTitle}>{title}</Text>
        {required && (
          <Text style={styles.requiredBadge}>Required</Text>
        )}
      </View>
    </View>
    <Text style={styles.permissionDescription}>{description}</Text>
    <CustomButton
      title={granted ? '✓ Granted' : 'Grant Permission'}
      onPress={onRequest}
      variant={granted ? 'calm' : 'primary'}
      size="medium"
      fullWidth
      disabled={granted}
      style={styles.permissionButton}
    />
  </Card>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: theme.spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  emoji: {
    fontSize: 64,
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.xxl,
    fontWeight: '700',
    color: theme.colors.textDark,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.typography.md,
    color: theme.colors.textLight,
    textAlign: 'center',
    lineHeight: theme.typography.lineHeight.relaxed * theme.typography.md,
  },
  permissions: {
    marginBottom: theme.spacing.lg,
  },
  permissionCard: {
    marginBottom: theme.spacing.md,
  },
  permissionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  permissionEmoji: {
    fontSize: 32,
    marginRight: theme.spacing.md,
  },
  permissionInfo: {
    flex: 1,
  },
  permissionTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs,
  },
  requiredBadge: {
    fontSize: theme.typography.xs,
    color: theme.colors.accent,
    fontWeight: '600',
  },
  permissionDescription: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    lineHeight: theme.typography.lineHeight.normal * theme.typography.sm,
    marginBottom: theme.spacing.md,
  },
  permissionButton: {
    marginTop: theme.spacing.sm,
  },
  privacy: {
    backgroundColor: theme.colors.calm,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
  },
  privacyTitle: {
    fontSize: theme.typography.md,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.sm,
  },
  privacyText: {
    fontSize: theme.typography.sm,
    color: theme.colors.text,
    lineHeight: theme.typography.lineHeight.normal * theme.typography.sm,
  },
  footer: {
    marginTop: 'auto',
  },
  note: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginTop: theme.spacing.md,
  },
});

export default PermissionsScreen;
