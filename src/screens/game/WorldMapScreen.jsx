import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useSelector} from 'react-redux';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';
import theme from '../../config/theme';

const worlds = [
  {
    id: 1,
    name: 'Awakening',
    emoji: '🌅',
    description: 'Begin your journey to awareness',
    color: theme.colors.primaryLight,
    levels: 10,
  },
  {
    id: 2,
    name: 'Discovery',
    emoji: '🔍',
    description: 'Uncover patterns and insights',
    color: theme.colors.secondaryLight,
    levels: 10,
  },
  {
    id: 3,
    name: 'Growth',
    emoji: '🌱',
    description: 'Cultivate better habits',
    color: theme.colors.calm,
    levels: 10,
  },
  {
    id: 4,
    name: 'Mastery',
    emoji: '🎯',
    description: 'Strengthen your resolve',
    color: theme.colors.accentLight,
    levels: 10,
  },
  {
    id: 5,
    name: 'Harmony',
    emoji: '⚖️',
    description: 'Find digital balance',
    color: theme.colors.focus,
    levels: 10,
  },
];

const WorldMapScreen = ({navigation}) => {
  const {currentWorld, currentLevel} = useSelector(state => state.game);
  const {completedWorlds, completedLevels} = useSelector(
    state => state.progress,
  );

  const getWorldStatus = worldId => {
    if (worldId < currentWorld) return 'completed';
    if (worldId === currentWorld) return 'current';
    return 'locked';
  };

  const getWorldProgress = worldId => {
    if (worldId < currentWorld) return 100;
    if (worldId === currentWorld) {
      return (currentLevel / 10) * 100;
    }
    return 0;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.calm]}
        animated={true}>
        <View style={styles.header}>
          <Text style={styles.backButton} onPress={() => navigation.goBack()}>
            ‹ Back
          </Text>
          <Text style={styles.title}>Your Journey</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <View style={styles.pathLine} />

          {worlds.map((world, index) => {
            const status = getWorldStatus(world.id);
            const progress = getWorldProgress(world.id);

            return (
              <View key={world.id} style={styles.worldContainer}>
                <View
                  style={[
                    styles.worldNode,
                    {backgroundColor: world.color},
                    status === 'locked' && styles.worldNodeLocked,
                  ]}>
                  <Text
                    style={[
                      styles.worldEmoji,
                      status === 'locked' && styles.worldEmojiLocked,
                    ]}>
                    {status === 'locked' ? '🔒' : world.emoji}
                  </Text>
                </View>

                <Card
                  style={[
                    styles.worldCard,
                    status === 'current' && styles.worldCardCurrent,
                    status === 'locked' && styles.worldCardLocked,
                  ]}>
                  <View style={styles.worldHeader}>
                    <Text style={styles.worldName}>
                      {world.name}
                    </Text>
                    {status === 'completed' && (
                      <Badge text="✓ Complete" variant="success" size="small" />
                    )}
                    {status === 'current' && (
                      <Badge text="In Progress" variant="accent" size="small" />
                    )}
                    {status === 'locked' && (
                      <Badge text="Locked" variant="calm" size="small" />
                    )}
                  </View>

                  <Text
                    style={[
                      styles.worldDescription,
                      status === 'locked' && styles.textLocked,
                    ]}>
                    {world.description}
                  </Text>

                  {status !== 'locked' && (
                    <View style={styles.progressSection}>
                      <ProgressBar
                        progress={progress}
                        color={status === 'completed' ? 'success' : 'primary'}
                        showLabel
                        label={`${Math.round(progress)}% Complete`}
                      />
                      <Text style={styles.levelInfo}>
                        {status === 'completed'
                          ? `All ${world.levels} levels completed! 🎉`
                          : `Level ${currentLevel} of ${world.levels}`}
                      </Text>
                    </View>
                  )}
                </Card>
              </View>
            );
          })}

          <View style={styles.motivationalSection}>
            <Text style={styles.motivationalEmoji}>🌟</Text>
            <Text style={styles.motivationalText}>
              Every step forward is progress.{'\n'}
              Take your time and enjoy the journey.
            </Text>
          </View>
        </ScrollView>
      </AnimatedBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    ...theme.shadows.sm,
  },
  backButton: {
    fontSize: theme.typography.xl,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  title: {
    fontSize: theme.typography.lg,
    fontWeight: '700',
    color: theme.colors.textDark,
  },
  placeholder: {
    width: 50,
  },
  content: {
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xxl,
  },
  pathLine: {
    position: 'absolute',
    left: 60,
    top: theme.spacing.xxl + 40,
    bottom: theme.spacing.xxl,
    width: 2,
    backgroundColor: theme.colors.border,
  },
  worldContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.xl,
  },
  worldNode: {
    width: 80,
    height: 80,
    borderRadius: theme.borderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
    ...theme.shadows.md,
  },
  worldNodeLocked: {
    backgroundColor: theme.colors.borderLight,
  },
  worldEmoji: {
    fontSize: 40,
  },
  worldEmojiLocked: {
    opacity: 0.5,
  },
  worldCard: {
    flex: 1,
  },
  worldCardCurrent: {
    borderWidth: 2,
    borderColor: theme.colors.accent,
  },
  worldCardLocked: {
    opacity: 0.6,
  },
  worldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  worldName: {
    fontSize: theme.typography.lg,
    fontWeight: '700',
    color: theme.colors.textDark,
  },
  worldDescription: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.md,
  },
  textLocked: {
    opacity: 0.5,
  },
  progressSection: {
    marginTop: theme.spacing.sm,
  },
  levelInfo: {
    fontSize: theme.typography.sm,
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
  motivationalSection: {
    alignItems: 'center',
    marginTop: theme.spacing.xl,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.lg,
  },
  motivationalEmoji: {
    fontSize: 48,
    marginBottom: theme.spacing.md,
  },
  motivationalText: {
    fontSize: theme.typography.md,
    color: theme.colors.textDark,
    textAlign: 'center',
    lineHeight: theme.typography.lineHeight.relaxed * theme.typography.md,
  },
});

export default WorldMapScreen;
