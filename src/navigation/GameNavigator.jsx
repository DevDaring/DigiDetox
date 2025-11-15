import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {TransitionPresets} from '@react-navigation/stack';

// Import screens
import MainGameScreen from '../screens/game/MainGameScreen';
import PuzzleScreen from '../screens/game/PuzzleScreen';
import MoralDilemmaScreen from '../screens/game/MoralDilemmaScreen';
import WorldMapScreen from '../screens/game/WorldMapScreen';
import BossEncounterScreen from '../screens/game/BossEncounterScreen';

const Stack = createStackNavigator();

const GameNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.ModalSlideFromBottomIOS,
      }}>
      <Stack.Screen name="MainGame" component={MainGameScreen} />
      <Stack.Screen name="WorldMap" component={WorldMapScreen} />
      <Stack.Screen name="Puzzle" component={PuzzleScreen} />
      <Stack.Screen name="MoralDilemma" component={MoralDilemmaScreen} />
      <Stack.Screen name="BossEncounter" component={BossEncounterScreen} />
    </Stack.Navigator>
  );
};

export default GameNavigator;
