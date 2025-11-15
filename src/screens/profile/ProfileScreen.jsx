import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useSelector} from 'react-redux';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';
import theme from '../../config/theme';

const ProfileScreen = () => {
  const {profile} = useSelector(state => state.user);
  const {
    totalScore,
    achievements,
    dailyStreak,
    puzzlesSolved,
    dilemmasCompleted,
  } = useSelector(state => state.progress);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.secondaryLight]}
        animated={true}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          {/* Profile Header */}
          <Card style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>🌱</Text>
            </View>
            <Text style={styles.name}>{profile.name || 'Mindful Traveler'}</Text>
            <Text style={styles.joinDate}>
              Journey started: {profile.joinDate || 'Today'}
            </Text>
            <View style={styles.badges}>
              <Badge text={`🔥 ${dailyStreak} day streak`} variant="accent" />
            </View>
          </Card>

          {/* Stats Overview */}
          <Card style={styles.statsCard}>
            <Text style={styles.cardTitle}>Journey Stats</Text>
            <View style={styles.statsGrid}>
              <StatBox
                emoji="⭐"
                value={totalScore.toLocaleString()}
                label="Total Score"
              />
              <StatBox
                emoji="🧩"
                value={puzzlesSolved}
                label="Puzzles Solved"
              />
              <StatBox
                emoji="💭"
                value={dilemmasCompleted}
                label="Reflections"
              />
              <StatBox
                emoji="🏆"
                value={achievements.length}
                label="Achievements"
              />
            </View>
          </Card>

          {/* Recent Achievements */}
          <Card style={styles.achievementsCard}>
            <Text style={styles.cardTitle}>Recent Achievements</Text>
            {achievements.length > 0 ? (
              achievements.slice(0, 3).map((achievement, index) => (
                <AchievementItem
                  key={index}
                  emoji={achievement.emoji || '🏅'}
                  title={achievement.title}
                  description={achievement.description}
                />
              ))
            ) : (
              <EmptyState
                emoji="🌟"
                text="Complete puzzles and make choices to earn achievements"
              />
            )}
          </Card>

          {/* Progress Overview */}
          <Card style={styles.progressCard}>
            <Text style={styles.cardTitle}>Current Progress</Text>

            <ProgressItem
              label="Daily Goal"
              progress={75}
              color="primary"
            />

            <ProgressItem
              label="Weekly Challenge"
              progress={50}
              color="secondary"
            />

            <ProgressItem
              label="Mindfulness Level"
              progress={60}
              color="calm"
            />
          </Card>

          {/* Motivational Message */}
          <Card style={styles.motivationCard}>
            <Text style={styles.motivationEmoji}>✨</Text>
            <Text style={styles.motivationTitle}>Keep Growing!</Text>
            <Text style={styles.motivationText}>
              Every small step brings you closer to digital harmony. You're
              doing wonderfully.
            </Text>
          </Card>
        </ScrollView>
      </AnimatedBackground>
    </SafeAreaView>
  );
};

const StatBox = ({emoji, value, label}) => (
  <View style={styles.statBox}>
    <Text style={styles.statEmoji}>{emoji}</Text>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const AchievementItem = ({emoji, title, description}) => (
  <View style={styles.achievementItem}>
    <Text style={styles.achievementEmoji}>{emoji}</Text>
    <View style={styles.achievementContent}>
      <Text style={styles.achievementTitle}>{title}</Text>
      <Text style={styles.achievementDescription}>{description}</Text>
    </View>
  </View>
);

const EmptyState = ({emoji, text}) => (
  <View style={styles.emptyState}>
    <Text style={styles.emptyEmoji}>{emoji}</Text>
    <Text style={styles.emptyText}>{text}</Text>
  </View>
);

const ProgressItem = ({label, progress, color}) => (
  <View style={styles.progressItem}>
    <ProgressBar
      progress={progress}
      showLabel
      label={label}
      color={color}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.lg,
  },
  profileCard: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.secondaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  avatarEmoji: {
    fontSize: 56,
  },
  name: {
    fontSize: theme.typography.xl,
    fontWeight: '700',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs,
  },
  joinDate: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.md,
  },
  badges: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  statsCard: {
    marginBottom: theme.spacing.md,
  },
  cardTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statBox: {
    width: '48%',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
  },
  statEmoji: {
    fontSize: 32,
    marginBottom: theme.spacing.sm,
  },
  statValue: {
    fontSize: theme.typography.xl,
    fontWeight: '700',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    fontSize: theme.typography.xs,
    color: theme.colors.textLight,
    textAlign: 'center',
  },
  achievementsCard: {
    marginBottom: theme.spacing.md,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
  },
  achievementEmoji: {
    fontSize: 32,
    marginRight: theme.spacing.md,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: theme.typography.md,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs / 2,
  },
  achievementDescription: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
  },
  emptyState: {
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: theme.spacing.md,
  },
  emptyText: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    textAlign: 'center',
  },
  progressCard: {
    marginBottom: theme.spacing.md,
  },
  progressItem: {
    marginBottom: theme.spacing.md,
  },
  motivationCard: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.accentLight,
  },
  motivationEmoji: {
    fontSize: 56,
    marginBottom: theme.spacing.md,
  },
  motivationTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.sm,
  },
  motivationText: {
    fontSize: theme.typography.md,
    color: theme.colors.text,
    textAlign: 'center',
    lineHeight: theme.typography.lineHeight.relaxed * theme.typography.md,
  },
});

export default ProfileScreen;
