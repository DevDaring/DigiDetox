import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import CustomButton from '../../components/ui/CustomButton';
import theme from '../../config/theme';

const WelcomeScreen = ({navigation}) => {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.calm]}
        animated={true}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.emoji}>🌱</Text>
            <Text style={styles.title}>Welcome to DigiDetox</Text>
            <Text style={styles.subtitle}>
              Transform your digital habits through a gentle journey of
              self-discovery
            </Text>
          </View>

          <View style={styles.features}>
            <FeatureItem
              emoji="🎮"
              title="Engaging Gameplay"
              description="Solve puzzles and make meaningful choices"
            />
            <FeatureItem
              emoji="📊"
              title="Personal Insights"
              description="Understand your screen time patterns"
            />
            <FeatureItem
              emoji="🌟"
              title="Gentle Progress"
              description="Build better habits at your own pace"
            />
          </View>

          <View style={styles.footer}>
            <CustomButton
              title="Begin Your Journey"
              onPress={() => navigation.navigate('Permissions')}
              variant="primary"
              size="large"
              fullWidth
            />
            <Text style={styles.note}>
              A calm, cheerful companion for digital wellness
            </Text>
          </View>
        </ScrollView>
      </AnimatedBackground>
    </SafeAreaView>
  );
};

const FeatureItem = ({emoji, title, description}) => (
  <View style={styles.featureItem}>
    <Text style={styles.featureEmoji}>{emoji}</Text>
    <View style={styles.featureText}>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: theme.spacing.xl,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: theme.spacing.xxl,
  },
  emoji: {
    fontSize: 80,
    marginBottom: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.xxxl,
    fontWeight: '700',
    color: theme.colors.textDark,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  subtitle: {
    fontSize: theme.typography.md,
    color: theme.colors.textLight,
    textAlign: 'center',
    lineHeight: theme.typography.lineHeight.relaxed * theme.typography.md,
  },
  features: {
    marginVertical: theme.spacing.xl,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  featureEmoji: {
    fontSize: 40,
    marginRight: theme.spacing.md,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: theme.typography.md,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs,
  },
  featureDescription: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    lineHeight: theme.typography.lineHeight.normal * theme.typography.sm,
  },
  footer: {
    marginTop: theme.spacing.xl,
  },
  note: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginTop: theme.spacing.md,
    fontStyle: 'italic',
  },
});

export default WelcomeScreen;
