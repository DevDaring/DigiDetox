import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useSelector} from 'react-redux';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import Card from '../../components/ui/Card';
import CustomButton from '../../components/ui/CustomButton';
import ProgressBar from '../../components/ui/ProgressBar';
import Badge from '../../components/ui/Badge';
import theme from '../../config/theme';

const MainGameScreen = ({navigation}) => {
  const {currentLevel, currentWorld, score, lives, streak} = useSelector(
    state => state.game,
  );
  const {dailyStreak, totalScore} = useSelector(state => state.progress);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.calm]}
        animated={true}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.greeting}>Welcome back! 🌟</Text>
            <Text style={styles.subtitle}>
              Let's continue your mindful journey
            </Text>
          </View>

          {/* Stats Overview */}
          <Card style={styles.statsCard}>
            <View style={styles.statsGrid}>
              <StatItem label="Daily Streak" value={`${dailyStreak} days`} emoji="🔥" />
              <StatItem label="Current Score" value={score} emoji="⭐" />
              <StatItem label="Lives" value={lives} emoji="❤️" />
              <StatItem label="Streak" value={streak} emoji="⚡" />
            </View>
          </Card>

          {/* Current Progress */}
          <Card style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>World {currentWorld}</Text>
              <Badge text={`Level ${currentLevel}`} variant="primary" />
            </View>
            <ProgressBar
              progress={(currentLevel % 10) * 10}
              showLabel
              label="World Progress"
              color="primary"
            />
            <Text style={styles.progressHint}>
              Complete levels to unlock new worlds
            </Text>
          </Card>

          {/* Game Modes */}
          <View style={styles.gameModesSection}>
            <Text style={styles.sectionTitle}>Choose Your Path</Text>

            <GameModeCard
              emoji="🧩"
              title="Solve a Puzzle"
              description="Challenge your focus with mindful puzzles"
              color="primary"
              onPress={() => navigation.navigate('Puzzle')}
            />

            <GameModeCard
              emoji="💭"
              title="Moral Dilemma"
              description="Reflect on meaningful choices"
              color="secondary"
              onPress={() => navigation.navigate('MoralDilemma')}
            />

            <GameModeCard
              emoji="🗺️"
              title="World Map"
              description="View your journey and progress"
              color="calm"
              onPress={() => navigation.navigate('WorldMap')}
            />
          </View>

          {/* Daily Challenge */}
          <Card style={styles.dailyCard}>
            <View style={styles.dailyHeader}>
              <Text style={styles.dailyEmoji}>🌅</Text>
              <View style={styles.dailyInfo}>
                <Text style={styles.dailyTitle}>Daily Challenge</Text>
                <Text style={styles.dailyDescription}>
                  Complete a 5-minute focus exercise
                </Text>
              </View>
            </View>
            <CustomButton
              title="Start Challenge"
              variant="accent"
              size="medium"
              fullWidth
            />
          </Card>
        </ScrollView>
      </AnimatedBackground>
    </SafeAreaView>
  );
};

const StatItem = ({label, value, emoji}) => (
  <View style={styles.statItem}>
    <Text style={styles.statEmoji}>{emoji}</Text>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const GameModeCard = ({emoji, title, description, color, onPress}) => (
  <Card style={styles.gameModeCard} onPress={onPress}>
    <View style={styles.gameModeContent}>
      <Text style={styles.gameModeEmoji}>{emoji}</Text>
      <View style={styles.gameModeText}>
        <Text style={styles.gameModeTitle}>{title}</Text>
        <Text style={styles.gameModeDescription}>{description}</Text>
      </View>
      <Text style={styles.gameModeArrow}>›</Text>
    </View>
  </Card>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.lg,
  },
  greeting: {
    fontSize: theme.typography.xxl,
    fontWeight: '700',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.md,
    color: theme.colors.textLight,
  },
  statsCard: {
    marginBottom: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  statEmoji: {
    fontSize: 32,
    marginBottom: theme.spacing.xs,
  },
  statValue: {
    fontSize: theme.typography.lg,
    fontWeight: '700',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs / 2,
  },
  statLabel: {
    fontSize: theme.typography.xs,
    color: theme.colors.textLight,
  },
  progressCard: {
    marginBottom: theme.spacing.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  progressTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textDark,
  },
  progressHint: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
  gameModesSection: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.md,
  },
  gameModeCard: {
    marginBottom: theme.spacing.sm,
  },
  gameModeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gameModeEmoji: {
    fontSize: 40,
    marginRight: theme.spacing.md,
  },
  gameModeText: {
    flex: 1,
  },
  gameModeTitle: {
    fontSize: theme.typography.md,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs / 2,
  },
  gameModeDescription: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
  },
  gameModeArrow: {
    fontSize: 32,
    color: theme.colors.textLight,
  },
  dailyCard: {
    backgroundColor: theme.colors.accentLight,
    marginBottom: theme.spacing.lg,
  },
  dailyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  dailyEmoji: {
    fontSize: 40,
    marginRight: theme.spacing.md,
  },
  dailyInfo: {
    flex: 1,
  },
  dailyTitle: {
    fontSize: theme.typography.md,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs / 2,
  },
  dailyDescription: {
    fontSize: theme.typography.sm,
    color: theme.colors.text,
  },
});

export default MainGameScreen;
