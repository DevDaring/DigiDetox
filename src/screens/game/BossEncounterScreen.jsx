import React, {useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import Card from '../../components/ui/Card';
import CustomButton from '../../components/ui/CustomButton';
import ProgressBar from '../../components/ui/ProgressBar';
import theme from '../../config/theme';

const BossEncounterScreen = ({navigation}) => {
  const [bossHealth, setBossHealth] = useState(100);
  const [playerHealth, setPlayerHealth] = useState(100);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.focus]}
        animated={true}>
        <View style={styles.header}>
          <CustomButton
            title="← Back"
            onPress={() => navigation.goBack()}
            variant="outline"
            size="small"
            style={styles.backButton}
          />
        </View>

        <View style={styles.content}>
          <Card style={styles.encounterCard} elevation="lg">
            <Text style={styles.title}>Boss Encounter</Text>
            <Text style={styles.bossEmoji}>👾</Text>
            <Text style={styles.bossName}>The Infinite Scroll</Text>

            <View style={styles.healthSection}>
              <View style={styles.healthBar}>
                <Text style={styles.healthLabel}>Boss</Text>
                <ProgressBar
                  progress={bossHealth}
                  color="error"
                  height={16}
                  showLabel
                />
              </View>

              <View style={styles.healthBar}>
                <Text style={styles.healthLabel}>You</Text>
                <ProgressBar
                  progress={playerHealth}
                  color="success"
                  height={16}
                  showLabel
                />
              </View>
            </View>

            <Text style={styles.comingSoon}>
              🚧 Boss battles coming soon! 🚧
            </Text>

            <Text style={styles.description}>
              Prepare yourself for an epic challenge that will test everything
              you've learned on your journey to digital wellness.
            </Text>
          </Card>
        </View>
      </AnimatedBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: theme.spacing.lg,
  },
  backButton: {
    paddingHorizontal: theme.spacing.md,
    alignSelf: 'flex-start',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  encounterCard: {
    alignItems: 'center',
    padding: theme.spacing.xxl,
  },
  title: {
    fontSize: theme.typography.lg,
    fontWeight: '700',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.lg,
  },
  bossEmoji: {
    fontSize: 80,
    marginBottom: theme.spacing.md,
  },
  bossName: {
    fontSize: theme.typography.xl,
    fontWeight: '700',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xl,
  },
  healthSection: {
    width: '100%',
    marginBottom: theme.spacing.xl,
  },
  healthBar: {
    marginBottom: theme.spacing.md,
  },
  healthLabel: {
    fontSize: theme.typography.sm,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs,
  },
  comingSoon: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.accent,
    marginBottom: theme.spacing.md,
  },
  description: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    textAlign: 'center',
    lineHeight: theme.typography.lineHeight.relaxed * theme.typography.sm,
  },
});

export default BossEncounterScreen;
