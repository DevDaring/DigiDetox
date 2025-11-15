import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, Alert} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import Card from '../../components/ui/Card';
import CustomButton from '../../components/ui/CustomButton';
import ProgressBar from '../../components/ui/ProgressBar';
import {
  incrementScore,
  incrementStreak,
  resetStreak,
  setTimeRemaining,
} from '../../store/slices/gameSlice';
import {
  incrementPuzzlesSolved,
  unlockAchievement,
} from '../../store/slices/progressSlice';
import theme from '../../config/theme';

const samplePuzzles = [
  {
    id: 1,
    type: 'pattern',
    question: 'What comes next in the sequence?\n\n2, 4, 8, 16, ?',
    options: ['24', '32', '64', '128'],
    correctAnswer: 1,
    hint: 'Each number is doubled',
  },
  {
    id: 2,
    type: 'memory',
    question: 'Which of these activities is most mindful?',
    options: [
      'Scrolling while eating',
      'Mindful breathing',
      'Multitasking',
      'Constant notifications',
    ],
    correctAnswer: 1,
    hint: 'Focus on being present',
  },
];

const PuzzleScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const {streak, timeRemaining} = useSelector(state => state.game);
  const [currentPuzzle, setCurrentPuzzle] = useState(
    samplePuzzles[Math.floor(Math.random() * samplePuzzles.length)],
  );
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    // Set initial time (60 seconds for puzzle)
    dispatch(setTimeRemaining(60));
  }, []);

  const handleAnswer = answerIndex => {
    if (answered) return;

    setSelectedAnswer(answerIndex);
    setAnswered(true);

    const isCorrect = answerIndex === currentPuzzle.correctAnswer;

    if (isCorrect) {
      dispatch(incrementScore(100));
      dispatch(incrementStreak());
      dispatch(incrementPuzzlesSolved());

      setTimeout(() => {
        Alert.alert(
          'Well Done! 🌟',
          `You solved the puzzle!\n+100 points\nStreak: ${streak + 1}`,
          [
            {
              text: 'Continue',
              onPress: () => navigation.goBack(),
            },
          ],
        );
      }, 500);
    } else {
      dispatch(resetStreak());

      setTimeout(() => {
        Alert.alert(
          'Not Quite 💭',
          'Take a moment to reflect and try again.',
          [
            {
              text: 'Try Again',
              onPress: () => {
                setAnswered(false);
                setSelectedAnswer(null);
              },
            },
            {text: 'Skip', onPress: () => navigation.goBack()},
          ],
        );
      }, 500);
    }
  };

  const getButtonVariant = index => {
    if (!answered) return 'outline';
    if (index === currentPuzzle.correctAnswer) return 'secondary';
    if (index === selectedAnswer) return 'error';
    return 'outline';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.primaryLight]}
        animated={true}>
        <View style={styles.header}>
          <CustomButton
            title="← Back"
            onPress={() => navigation.goBack()}
            variant="outline"
            size="small"
            style={styles.backButton}
          />
          <View style={styles.streakBadge}>
            <Text style={styles.streakText}>🔥 {streak}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Card style={styles.puzzleCard} elevation="lg">
            <View style={styles.puzzleHeader}>
              <Text style={styles.puzzleType}>
                {currentPuzzle.type.toUpperCase()} PUZZLE
              </Text>
              <Text style={styles.puzzleEmoji}>
                {currentPuzzle.type === 'pattern' ? '🧩' : '🧠'}
              </Text>
            </View>

            <Text style={styles.question}>{currentPuzzle.question}</Text>

            <View style={styles.options}>
              {currentPuzzle.options.map((option, index) => (
                <CustomButton
                  key={index}
                  title={option}
                  onPress={() => handleAnswer(index)}
                  variant={getButtonVariant(index)}
                  size="medium"
                  fullWidth
                  disabled={answered}
                  style={styles.optionButton}
                />
              ))}
            </View>

            {!answered && (
              <CustomButton
                title={showHint ? currentPuzzle.hint : '💡 Need a hint?'}
                onPress={() => setShowHint(true)}
                variant="calm"
                size="small"
                fullWidth
                style={styles.hintButton}
              />
            )}
          </Card>

          <Card style={styles.motivationCard}>
            <Text style={styles.motivationText}>
              🌱 Take your time. This is about growth, not speed.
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
  },
  backButton: {
    paddingHorizontal: theme.spacing.md,
  },
  streakBadge: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    ...theme.shadows.sm,
  },
  streakText: {
    fontSize: theme.typography.md,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: theme.spacing.lg,
    justifyContent: 'center',
  },
  puzzleCard: {
    padding: theme.spacing.xl,
  },
  puzzleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  puzzleType: {
    fontSize: theme.typography.sm,
    fontWeight: '700',
    color: theme.colors.primary,
    letterSpacing: 1,
  },
  puzzleEmoji: {
    fontSize: 32,
  },
  question: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textDark,
    lineHeight: theme.typography.lineHeight.relaxed * theme.typography.lg,
    marginBottom: theme.spacing.xl,
    textAlign: 'center',
  },
  options: {
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  optionButton: {
    marginBottom: theme.spacing.sm,
  },
  hintButton: {
    marginTop: theme.spacing.md,
  },
  motivationCard: {
    marginTop: theme.spacing.lg,
    backgroundColor: theme.colors.calm,
  },
  motivationText: {
    fontSize: theme.typography.sm,
    color: theme.colors.textDark,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default PuzzleScreen;
