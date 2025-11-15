import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch} from 'react-redux';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import Card from '../../components/ui/Card';
import CustomButton from '../../components/ui/CustomButton';
import {makeChoice} from '../../store/slices/storySlice';
import {incrementScore} from '../../store/slices/gameSlice';
import {incrementDilemmasCompleted} from '../../store/slices/progressSlice';
import theme from '../../config/theme';

const sampleDilemmas = [
  {
    id: 1,
    situation:
      'You notice a friend constantly checking their phone during meals together.',
    question: 'What do you do?',
    choices: [
      {
        text: 'Gently mention it',
        consequence:
          'Your friend appreciates your honesty and becomes more present.',
        impact: 'compassionate',
      },
      {
        text: 'Say nothing',
        consequence:
          'You respect their autonomy, though the pattern continues.',
        impact: 'accepting',
      },
      {
        text: 'Share your own journey',
        consequence:
          'Your vulnerability inspires them to reflect on their habits.',
        impact: 'inspiring',
      },
    ],
  },
  {
    id: 2,
    situation:
      'You have 30 minutes of free time. Your phone is nearby, and you feel the urge to scroll.',
    question: 'What do you choose?',
    choices: [
      {
        text: 'Take a mindful walk',
        consequence:
          'You return feeling refreshed and more connected to yourself.',
        impact: 'mindful',
      },
      {
        text: 'Check social media',
        consequence:
          'The time passes quickly, but you feel slightly unsettled.',
        impact: 'habitual',
      },
      {
        text: 'Call a loved one',
        consequence:
          'A meaningful conversation brightens both your days.',
        impact: 'connected',
      },
    ],
  },
];

const MoralDilemmaScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const [dilemma] = useState(
    sampleDilemmas[Math.floor(Math.random() * sampleDilemmas.length)],
  );
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [showConsequence, setShowConsequence] = useState(false);

  const handleChoice = choiceIndex => {
    const choice = dilemma.choices[choiceIndex];
    setSelectedChoice(choiceIndex);
    setShowConsequence(true);

    // Record the choice
    dispatch(
      makeChoice({
        dilemmaId: dilemma.id,
        choiceIndex,
        impact: choice.impact,
      }),
    );

    // Award points for reflection
    dispatch(incrementScore(50));
    dispatch(incrementDilemmasCompleted());
  };

  const handleContinue = () => {
    navigation.goBack();
  };

  if (showConsequence && selectedChoice !== null) {
    const choice = dilemma.choices[selectedChoice];
    return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <AnimatedBackground
          colors={[theme.colors.background, theme.colors.secondaryLight]}
          animated={true}>
          <View style={styles.content}>
            <Card style={styles.consequenceCard} elevation="lg">
              <Text style={styles.consequenceEmoji}>✨</Text>
              <Text style={styles.consequenceTitle}>Reflection</Text>
              <Text style={styles.consequenceText}>{choice.consequence}</Text>

              <View style={styles.impactBadge}>
                <Text style={styles.impactText}>
                  {choice.impact.toUpperCase()}
                </Text>
              </View>

              <Text style={styles.wisdomText}>
                Every choice is an opportunity to align with your values.
              </Text>

              <CustomButton
                title="Continue Your Journey"
                onPress={handleContinue}
                variant="secondary"
                size="large"
                fullWidth
                style={styles.continueButton}
              />
            </Card>
          </View>
        </AnimatedBackground>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.secondaryLight]}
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

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.dilemmaHeader}>
            <Text style={styles.dilemmaEmoji}>💭</Text>
            <Text style={styles.dilemmaTitle}>Moral Reflection</Text>
            <Text style={styles.dilemmaSubtitle}>
              Consider this scenario thoughtfully
            </Text>
          </View>

          <Card style={styles.situationCard} elevation="md">
            <Text style={styles.situationLabel}>SITUATION</Text>
            <Text style={styles.situationText}>{dilemma.situation}</Text>
          </Card>

          <Text style={styles.questionText}>{dilemma.question}</Text>

          <View style={styles.choices}>
            {dilemma.choices.map((choice, index) => (
              <Card
                key={index}
                style={styles.choiceCard}
                onPress={() => handleChoice(index)}>
                <Text style={styles.choiceNumber}>Option {index + 1}</Text>
                <Text style={styles.choiceText}>{choice.text}</Text>
                <Text style={styles.choiceArrow}>→</Text>
              </Card>
            ))}
          </View>

          <Card style={styles.reminderCard}>
            <Text style={styles.reminderText}>
              🌸 There's no wrong answer. This is about self-reflection and
              awareness.
            </Text>
          </Card>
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
  scrollContent: {
    padding: theme.spacing.lg,
  },
  dilemmaHeader: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  dilemmaEmoji: {
    fontSize: 64,
    marginBottom: theme.spacing.md,
  },
  dilemmaTitle: {
    fontSize: theme.typography.xxl,
    fontWeight: '700',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs,
  },
  dilemmaSubtitle: {
    fontSize: theme.typography.md,
    color: theme.colors.textLight,
  },
  situationCard: {
    backgroundColor: theme.colors.calm,
    marginBottom: theme.spacing.lg,
  },
  situationLabel: {
    fontSize: theme.typography.xs,
    fontWeight: '700',
    color: theme.colors.secondary,
    marginBottom: theme.spacing.sm,
    letterSpacing: 1,
  },
  situationText: {
    fontSize: theme.typography.md,
    color: theme.colors.textDark,
    lineHeight: theme.typography.lineHeight.relaxed * theme.typography.md,
  },
  questionText: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textDark,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  choices: {
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  choiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
  },
  choiceNumber: {
    fontSize: theme.typography.xs,
    fontWeight: '700',
    color: theme.colors.secondary,
    marginRight: theme.spacing.md,
  },
  choiceText: {
    flex: 1,
    fontSize: theme.typography.md,
    fontWeight: '500',
    color: theme.colors.textDark,
  },
  choiceArrow: {
    fontSize: theme.typography.xl,
    color: theme.colors.textLight,
  },
  reminderCard: {
    backgroundColor: theme.colors.primaryLight,
  },
  reminderText: {
    fontSize: theme.typography.sm,
    color: theme.colors.textDark,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  consequenceCard: {
    alignItems: 'center',
    padding: theme.spacing.xxl,
  },
  consequenceEmoji: {
    fontSize: 72,
    marginBottom: theme.spacing.lg,
  },
  consequenceTitle: {
    fontSize: theme.typography.xl,
    fontWeight: '700',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.lg,
  },
  consequenceText: {
    fontSize: theme.typography.md,
    color: theme.colors.text,
    textAlign: 'center',
    lineHeight: theme.typography.lineHeight.relaxed * theme.typography.md,
    marginBottom: theme.spacing.lg,
  },
  impactBadge: {
    backgroundColor: theme.colors.secondaryLight,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    marginBottom: theme.spacing.lg,
  },
  impactText: {
    fontSize: theme.typography.sm,
    fontWeight: '700',
    color: theme.colors.secondaryDark,
    letterSpacing: 1,
  },
  wisdomText: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: theme.spacing.xl,
  },
  continueButton: {
    marginTop: theme.spacing.md,
  },
});

export default MoralDilemmaScreen;
