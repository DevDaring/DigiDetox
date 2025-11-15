import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import CustomButton from '../../components/ui/CustomButton';
import Card from '../../components/ui/Card';
import ProgressBar from '../../components/ui/ProgressBar';
import theme from '../../config/theme';

const questions = [
  {
    id: 1,
    question: 'How do you feel about your current screen time?',
    options: [
      {text: 'Concerned', emoji: '😟'},
      {text: 'Aware', emoji: '🤔'},
      {text: 'Curious', emoji: '💭'},
      {text: 'Content', emoji: '😌'},
    ],
  },
  {
    id: 2,
    question: 'What would you like to achieve?',
    options: [
      {text: 'Reduce screen time', emoji: '⏱️'},
      {text: 'Be more mindful', emoji: '🧘'},
      {text: 'Better sleep', emoji: '😴'},
      {text: 'More focus', emoji: '🎯'},
    ],
  },
  {
    id: 3,
    question: 'How much time do you estimate you spend on your phone daily?',
    options: [
      {text: '1-2 hours', emoji: '⏳'},
      {text: '3-4 hours', emoji: '⌛'},
      {text: '5-6 hours', emoji: '⏰'},
      {text: '7+ hours', emoji: '📱'},
    ],
  },
];

const InitialAssessmentScreen = ({navigation}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const handleAnswer = optionIndex => {
    const newAnswers = {
      ...answers,
      [questions[currentQuestion].id]: optionIndex,
    };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    }
  };

  const handleContinue = () => {
    navigation.navigate('Tutorial');
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isComplete = Object.keys(answers).length === questions.length;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <AnimatedBackground
        colors={[theme.colors.background, theme.colors.secondaryLight]}
        animated={true}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Quick Self-Reflection</Text>
            <Text style={styles.subtitle}>
              Help us understand your journey
            </Text>
            <ProgressBar
              progress={progress}
              height={8}
              color="secondary"
              style={styles.progressBar}
            />
          </View>

          <ScrollView
            contentContainerStyle={styles.questionContainer}
            showsVerticalScrollIndicator={false}>
            <Card style={styles.questionCard}>
              <Text style={styles.questionNumber}>
                Question {currentQuestion + 1} of {questions.length}
              </Text>
              <Text style={styles.question}>
                {questions[currentQuestion].question}
              </Text>

              <View style={styles.options}>
                {questions[currentQuestion].options.map((option, index) => (
                  <OptionButton
                    key={index}
                    option={option}
                    selected={
                      answers[questions[currentQuestion].id] === index
                    }
                    onPress={() => handleAnswer(index)}
                  />
                ))}
              </View>
            </Card>

            {isComplete && (
              <View style={styles.completeMessage}>
                <Text style={styles.completeEmoji}>✨</Text>
                <Text style={styles.completeText}>
                  Thank you for sharing! Let's begin your journey.
                </Text>
              </View>
            )}
          </ScrollView>

          {isComplete && (
            <View style={styles.footer}>
              <CustomButton
                title="Continue to Tutorial"
                onPress={handleContinue}
                variant="secondary"
                size="large"
                fullWidth
              />
            </View>
          )}
        </View>
      </AnimatedBackground>
    </SafeAreaView>
  );
};

const OptionButton = ({option, selected, onPress}) => (
  <CustomButton
    title={`${option.emoji}  ${option.text}`}
    onPress={onPress}
    variant={selected ? 'primary' : 'outline'}
    size="medium"
    fullWidth
    style={styles.optionButton}
  />
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: theme.spacing.xl,
  },
  header: {
    marginBottom: theme.spacing.xl,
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
    marginBottom: theme.spacing.lg,
  },
  progressBar: {
    marginTop: theme.spacing.md,
  },
  questionContainer: {
    flexGrow: 1,
  },
  questionCard: {
    padding: theme.spacing.xl,
  },
  questionNumber: {
    fontSize: theme.typography.sm,
    color: theme.colors.secondary,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  question: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xl,
    lineHeight: theme.typography.lineHeight.relaxed * theme.typography.lg,
  },
  options: {
    gap: theme.spacing.md,
  },
  optionButton: {
    marginBottom: theme.spacing.sm,
  },
  completeMessage: {
    alignItems: 'center',
    marginTop: theme.spacing.xl,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.secondaryLight,
    borderRadius: theme.borderRadius.lg,
  },
  completeEmoji: {
    fontSize: 48,
    marginBottom: theme.spacing.md,
  },
  completeText: {
    fontSize: theme.typography.md,
    color: theme.colors.textDark,
    textAlign: 'center',
    fontWeight: '500',
  },
  footer: {
    marginTop: theme.spacing.lg,
  },
});

export default InitialAssessmentScreen;
