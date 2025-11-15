import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch} from 'react-redux';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import CustomButton from '../../components/ui/CustomButton';
import Card from '../../components/ui/Card';
import {completeOnboarding, completeTutorial} from '../../store/slices/userSlice';
import theme from '../../config/theme';

const tutorialSteps = [
  {
    emoji: '🎮',
    title: 'Solve Engaging Puzzles',
    description:
      'Challenge your mind with gentle puzzles designed to promote focus and mindfulness.',
  },
  {
    emoji: '💭',
    title: 'Make Meaningful Choices',
    description:
      'Navigate moral dilemmas that reflect on digital life and personal values.',
  },
  {
    emoji: '📊',
    title: 'Track Your Progress',
    description:
      'See real insights about your screen time and celebrate your achievements.',
  },
  {
    emoji: '🌟',
    title: 'Grow at Your Pace',
    description:
      'No pressure, no judgment. This is your journey to digital wellness.',
  },
];

const TutorialScreen = () => {
  const dispatch = useDispatch();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleStart = () => {
    dispatch(completeTutorial());
    dispatch(completeOnboarding());
  };

  const step = tutorialSteps[currentStep];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.primaryLight]}
        animated={true}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>How It Works</Text>
            <View style={styles.dots}>
              {tutorialSteps.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.dot,
                    index === currentStep && styles.dotActive,
                  ]}
                />
              ))}
            </View>
          </View>

          <View style={styles.stepContainer}>
            <Card style={styles.stepCard} elevation="lg">
              <Text style={styles.stepEmoji}>{step.emoji}</Text>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDescription}>{step.description}</Text>
            </Card>
          </View>

          <View style={styles.footer}>
            {currentStep < tutorialSteps.length - 1 ? (
              <CustomButton
                title="Next"
                onPress={handleNext}
                variant="primary"
                size="large"
                fullWidth
              />
            ) : (
              <CustomButton
                title="Start My Journey 🚀"
                onPress={handleStart}
                variant="accent"
                size="large"
                fullWidth
              />
            )}

            {currentStep > 0 && (
              <CustomButton
                title="Previous"
                onPress={() => setCurrentStep(currentStep - 1)}
                variant="outline"
                size="medium"
                fullWidth
                style={styles.backButton}
              />
            )}
          </View>
        </View>
      </AnimatedBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: theme.spacing.xl,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.xxl,
    fontWeight: '700',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.lg,
  },
  dots: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.border,
  },
  dotActive: {
    backgroundColor: theme.colors.primary,
    width: 24,
  },
  stepContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  stepCard: {
    alignItems: 'center',
    padding: theme.spacing.xxl,
  },
  stepEmoji: {
    fontSize: 80,
    marginBottom: theme.spacing.xl,
  },
  stepTitle: {
    fontSize: theme.typography.xl,
    fontWeight: '700',
    color: theme.colors.textDark,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  stepDescription: {
    fontSize: theme.typography.md,
    color: theme.colors.textLight,
    textAlign: 'center',
    lineHeight: theme.typography.lineHeight.relaxed * theme.typography.md,
  },
  footer: {
    gap: theme.spacing.md,
  },
  backButton: {
    marginTop: theme.spacing.sm,
  },
});

export default TutorialScreen;
