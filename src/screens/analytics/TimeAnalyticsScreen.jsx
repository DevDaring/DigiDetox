import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useSelector} from 'react-redux';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import Card from '../../components/ui/Card';
import ProgressBar from '../../components/ui/ProgressBar';
import Badge from '../../components/ui/Badge';
import theme from '../../config/theme';

const TimeAnalyticsScreen = () => {
  const {dailyUsage, projections, insights} = useSelector(
    state => state.analytics,
  );

  // Sample data for demonstration
  const todayUsage = 3.5; // hours
  const weeklyAverage = 4.2;
  const goalHours = 2;
  const improvement = 25; // percentage

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.info]}
        animated={true}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.title}>Your Insights 📊</Text>
            <Text style={styles.subtitle}>
              Understanding your digital patterns
            </Text>
          </View>

          {/* Today's Overview */}
          <Card style={styles.todayCard}>
            <View style={styles.todayHeader}>
              <Text style={styles.todayTitle}>Today</Text>
              <Badge text="-25%" variant="success" />
            </View>
            <Text style={styles.todayHours}>{todayUsage}h</Text>
            <Text style={styles.todayLabel}>Screen Time</Text>
            <ProgressBar
              progress={(todayUsage / 8) * 100}
              color="primary"
              style={styles.todayProgress}
            />
            <Text style={styles.goalText}>
              Goal: {goalHours}h daily • {improvement}% improvement this week
            </Text>
          </Card>

          {/* Weekly Summary */}
          <Card style={styles.summaryCard}>
            <Text style={styles.cardTitle}>Weekly Average</Text>
            <View style={styles.weeklyGrid}>
              <DayCircle day="M" hours={4.5} />
              <DayCircle day="T" hours={3.8} />
              <DayCircle day="W" hours={4.2} />
              <DayCircle day="T" hours={3.5} />
              <DayCircle day="F" hours={5.1} />
              <DayCircle day="S" hours={6.2} />
              <DayCircle day="S" hours={4.8} />
            </View>
            <Text style={styles.averageText}>
              Average: {weeklyAverage}h per day
            </Text>
          </Card>

          {/* Life Projection */}
          <Card style={styles.projectionCard}>
            <Text style={styles.cardTitle}>50-Year Projection</Text>
            <Text style={styles.projectionEmoji}>⏳</Text>
            <Text style={styles.projectionText}>
              At your current rate, you'll spend
            </Text>
            <Text style={styles.projectionYears}>12.8 years</Text>
            <Text style={styles.projectionLabel}>on your phone</Text>

            <View style={styles.comparisonSection}>
              <Text style={styles.comparisonTitle}>
                In that time, you could:
              </Text>
              <ComparisonItem emoji="📚" text="Read 3,200 books" />
              <ComparisonItem emoji="🎓" text="Complete 640 online courses" />
              <ComparisonItem emoji="🎨" text="Master 5 new skills" />
              <ComparisonItem emoji="✈️" text="Visit 80 countries" />
            </View>
          </Card>

          {/* Insights */}
          <Card style={styles.insightsCard}>
            <Text style={styles.cardTitle}>Personal Insights</Text>

            <InsightItem
              emoji="🌅"
              title="Morning Mindfulness"
              description="You're most focused before 10 AM. Try important tasks then!"
              variant="success"
            />

            <InsightItem
              emoji="📱"
              title="Evening Pattern"
              description="Screen time peaks after 8 PM. Consider a wind-down routine."
              variant="warning"
            />

            <InsightItem
              emoji="🎯"
              title="Weekly Progress"
              description="You're 25% more mindful than last week. Keep it up!"
              variant="accent"
            />
          </Card>

          {/* Motivational */}
          <Card style={styles.motivationalCard}>
            <Text style={styles.motivationalEmoji}>🌟</Text>
            <Text style={styles.motivationalText}>
              Every moment of awareness is a step toward freedom.
            </Text>
          </Card>
        </ScrollView>
      </AnimatedBackground>
    </SafeAreaView>
  );
};

const DayCircle = ({day, hours}) => {
  const intensity = Math.min(hours / 8, 1);
  const backgroundColor = `rgba(107, 155, 209, ${intensity})`;

  return (
    <View style={styles.dayCircle}>
      <View style={[styles.dayCircleInner, {backgroundColor}]}>
        <Text style={styles.dayLabel}>{day}</Text>
      </View>
      <Text style={styles.dayHours}>{hours}h</Text>
    </View>
  );
};

const ComparisonItem = ({emoji, text}) => (
  <View style={styles.comparisonItem}>
    <Text style={styles.comparisonEmoji}>{emoji}</Text>
    <Text style={styles.comparisonText}>{text}</Text>
  </View>
);

const InsightItem = ({emoji, title, description, variant}) => (
  <View style={styles.insightItem}>
    <Text style={styles.insightEmoji}>{emoji}</Text>
    <View style={styles.insightContent}>
      <Text style={styles.insightTitle}>{title}</Text>
      <Text style={styles.insightDescription}>{description}</Text>
    </View>
  </View>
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
  title: {
    fontSize: theme.typography.xxl,
    fontWeight: '700',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.md,
    color: theme.colors.textLight,
  },
  todayCard: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  todayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  todayTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textDark,
  },
  todayHours: {
    fontSize: 56,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  todayLabel: {
    fontSize: theme.typography.md,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.lg,
  },
  todayProgress: {
    width: '100%',
    marginBottom: theme.spacing.md,
  },
  goalText: {
    fontSize: theme.typography.sm,
    color: theme.colors.text,
    textAlign: 'center',
  },
  summaryCard: {
    marginBottom: theme.spacing.md,
  },
  cardTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.md,
  },
  weeklyGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  dayCircle: {
    alignItems: 'center',
  },
  dayCircleInner: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  dayLabel: {
    fontSize: theme.typography.sm,
    fontWeight: '600',
    color: theme.colors.surface,
  },
  dayHours: {
    fontSize: theme.typography.xs,
    color: theme.colors.textLight,
  },
  averageText: {
    fontSize: theme.typography.sm,
    color: theme.colors.text,
    textAlign: 'center',
  },
  projectionCard: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.md,
    backgroundColor: theme.colors.accentLight,
  },
  projectionEmoji: {
    fontSize: 64,
    marginBottom: theme.spacing.md,
  },
  projectionText: {
    fontSize: theme.typography.md,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  projectionYears: {
    fontSize: 48,
    fontWeight: '700',
    color: theme.colors.accentDark,
    marginBottom: theme.spacing.xs,
  },
  projectionLabel: {
    fontSize: theme.typography.md,
    color: theme.colors.text,
    marginBottom: theme.spacing.xl,
  },
  comparisonSection: {
    width: '100%',
    marginTop: theme.spacing.lg,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
  },
  comparisonTitle: {
    fontSize: theme.typography.md,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  comparisonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  comparisonEmoji: {
    fontSize: 24,
    marginRight: theme.spacing.md,
  },
  comparisonText: {
    fontSize: theme.typography.sm,
    color: theme.colors.text,
  },
  insightsCard: {
    marginBottom: theme.spacing.md,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
  },
  insightEmoji: {
    fontSize: 32,
    marginRight: theme.spacing.md,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: theme.typography.md,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs,
  },
  insightDescription: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    lineHeight: theme.typography.lineHeight.normal * theme.typography.sm,
  },
  motivationalCard: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.primaryLight,
  },
  motivationalEmoji: {
    fontSize: 48,
    marginBottom: theme.spacing.md,
  },
  motivationalText: {
    fontSize: theme.typography.md,
    color: theme.colors.textDark,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default TimeAnalyticsScreen;
