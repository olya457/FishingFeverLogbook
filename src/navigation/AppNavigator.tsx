import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';

import LoaderScreen from '../screens/loader/LoaderScreen';
import OnboardingScreen from '../screens/onboarding/OnboardingScreen';
import BottomTabNavigator from './BottomTabNavigator';
import LogbookAddScreen from '../screens/logbook/LogbookAddScreen';
import LogbookEditScreen from '../screens/logbook/LogbookEditScreen';
import PlannerAddScreen from '../screens/planner/PlannerAddScreen';
import PlannerEditScreen from '../screens/planner/PlannerEditScreen';
import QuizPlayScreen from '../screens/quiz/QuizPlayScreen';
import LevelDoneScreen from '../screens/quiz/LevelDoneScreen';
import GameOverScreen from '../screens/quiz/GameOverScreen';
import SavedFishingGuide from '../screens/saved/SavedFishingGuide';
import SavedFishingTips from '../screens/saved/SavedFishingTips';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Loader"
        screenOptions={{ headerShown: false, animation: 'fade' }}
      >
        <Stack.Screen name="Loader" component={LoaderScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="MainApp" component={BottomTabNavigator} />
        <Stack.Screen name="LogbookAdd" component={LogbookAddScreen} />
        <Stack.Screen name="LogbookEdit" component={LogbookEditScreen} />
        <Stack.Screen name="PlannerAdd" component={PlannerAddScreen} />
        <Stack.Screen name="PlannerEdit" component={PlannerEditScreen} />
        <Stack.Screen name="QuizPlay" component={QuizPlayScreen} />
        <Stack.Screen name="LevelDone" component={LevelDoneScreen} />
        <Stack.Screen name="GameOver" component={GameOverScreen} />
        <Stack.Screen name="SavedFishingGuide" component={SavedFishingGuide} />
        <Stack.Screen name="SavedFishingTips" component={SavedFishingTips} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;