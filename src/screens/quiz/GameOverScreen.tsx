import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Share,
  ImageBackground,
  Image,
  useWindowDimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../navigation/types';
import { Colors } from '../../constants/colors';

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max));

type UiConfig = {
  isVerySmall: boolean;
  isSmall: boolean;
  isNarrow: boolean;
  sidePad: number;
  topGap: number;
  contentTopGap: number;
  bottomPad: number;
  boardWidth: number;
  boardHeight: number;
  boardFont: number;
  titleHorizontalPad: number;
  exitFont: number;
  exitRight: number;
  cardWidth: number;
  cardRadius: number;
  cardPad: number;
  cardGap: number;
  titleFont: number;
  subtitleFont: number;
  subtitleLine: number;
  actionsGap: number;
  iconBtnSize: number;
  iconSize: number;
  retryHeight: number;
  retryRadius: number;
  retryPadH: number;
  retryFont: number;
};

const buildUi = (width: number, height: number): UiConfig => {
  const isVerySmall = height < 700;
  const isSmall = height < 780;
  const isNarrow = width < 360;

  const sidePad = isNarrow ? 16 : 20;
  const boardWidth = clamp(width * 0.78, 240, 560);

  return {
    isVerySmall,
    isSmall,
    isNarrow,
    sidePad,
    topGap: isVerySmall ? 6 : isSmall ? 10 : 14,
    contentTopGap: isVerySmall ? 14 : isSmall ? 18 : 24,
    bottomPad: isVerySmall ? 90 : 110,
    boardWidth,
    boardHeight: isVerySmall ? 58 : isSmall ? 68 : 78,
    boardFont: isVerySmall ? 15 : isSmall ? 17 : 20,
    titleHorizontalPad: isVerySmall ? 74 : isSmall ? 84 : 92,
    exitFont: isVerySmall ? 12 : 14,
    exitRight: isVerySmall ? 14 : 16,
    cardWidth: Math.min(width - sidePad * 2, 560),
    cardRadius: isVerySmall ? 18 : 20,
    cardPad: isVerySmall ? 22 : isSmall ? 26 : 32,
    cardGap: isVerySmall ? 14 : 16,
    titleFont: isVerySmall ? 22 : isSmall ? 25 : 28,
    subtitleFont: isVerySmall ? 12 : isSmall ? 13 : 14,
    subtitleLine: isVerySmall ? 18 : isSmall ? 20 : 22,
    actionsGap: isVerySmall ? 10 : 14,
    iconBtnSize: isVerySmall ? 42 : 46,
    iconSize: isVerySmall ? 18 : 20,
    retryHeight: isVerySmall ? 46 : isSmall ? 50 : 54,
    retryRadius: isVerySmall ? 12 : 14,
    retryPadH: isVerySmall ? 18 : isSmall ? 20 : 24,
    retryFont: isVerySmall ? 14 : isSmall ? 15 : 16,
  };
};

const GameOverScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const ui = useMemo(() => buildUi(width, height), [width, height]);

  const goToQuiz = () => {
    navigation.navigate('MainApp', { screen: 'Quiz' } as any);
  };

  return (
    <ImageBackground
      source={require('../../assets/images/backgrounds/home_bg.png')}
      style={styles.container}
      resizeMode="cover"
    >
      <View
        style={[
          styles.headerWrapper,
          {
            marginTop: insets.top + ui.topGap,
            height: ui.boardHeight,
            width: ui.boardWidth,
          },
        ]}
      >
        <Image
          source={require('../../assets/images/ui/header_board.png')}
          style={styles.boardImg}
          resizeMode="stretch"
        />

        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={[
            styles.headerText,
            {
              fontSize: ui.boardFont,
              paddingHorizontal: ui.titleHorizontalPad,
            },
          ]}
        >
          Angler Quiz
        </Text>

        <TouchableOpacity
          style={[styles.exitBtn, { right: ui.exitRight }]}
          onPress={goToQuiz}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={[styles.exit, { fontSize: ui.exitFont }]}>Exit</Text>
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.content,
          {
            paddingHorizontal: ui.sidePad,
            paddingTop: ui.contentTopGap,
            paddingBottom: insets.bottom + ui.bottomPad,
          },
        ]}
      >
        <View
          style={[
            styles.card,
            {
              width: ui.cardWidth,
              borderRadius: ui.cardRadius,
              padding: ui.cardPad,
              gap: ui.cardGap,
            },
          ]}
        >
          <Text
            style={[
              styles.title,
              {
                fontSize: ui.titleFont,
              },
            ]}
          >
            Next Time
          </Text>

          <Text
            style={[
              styles.subtitle,
              {
                fontSize: ui.subtitleFont,
                lineHeight: ui.subtitleLine,
              },
            ]}
          >
            Review your knowledge and give the quiz another try.
          </Text>

          <View
            style={[
              styles.actions,
              {
                gap: ui.actionsGap,
                marginTop: ui.isVerySmall ? 4 : 8,
              },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.iconBtn,
                {
                  width: ui.iconBtnSize,
                  height: ui.iconBtnSize,
                  borderRadius: ui.iconBtnSize / 2,
                },
              ]}
              onPress={() =>
                Share.share({
                  message: 'I tried the Angler Quiz! 🎣 Give it a go!',
                })
              }
              activeOpacity={0.85}
            >
              <Text style={{ fontSize: ui.iconSize }}>📤</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.retryBtn,
                {
                  minHeight: ui.retryHeight,
                  borderRadius: ui.retryRadius,
                  paddingHorizontal: ui.retryPadH,
                },
              ]}
              onPress={() => navigation.replace('QuizPlay', { level: 1 })}
              activeOpacity={0.88}
            >
              <Text
                style={[
                  styles.retryBtnText,
                  {
                    fontSize: ui.retryFont,
                  },
                ]}
              >
                Retry Quiz
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.iconBtn,
                {
                  width: ui.iconBtnSize,
                  height: ui.iconBtnSize,
                  borderRadius: ui.iconBtnSize / 2,
                },
              ]}
              onPress={goToQuiz}
              activeOpacity={0.85}
            >
              <Text style={{ fontSize: ui.iconSize }}>🏠</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  headerWrapper: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },

  boardImg: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },

  headerText: {
    color: Colors.white,
    fontWeight: '800',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },

  exitBtn: {
    position: 'absolute',
    top: '50%',
    marginTop: -12,
  },

  exit: {
    color: Colors.white,
    fontWeight: '700',
  },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  card: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },

  title: {
    fontWeight: 'bold',
    color: Colors.red,
    textAlign: 'center',
  },

  subtitle: {
    color: Colors.text,
    textAlign: 'center',
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconBtn: {
    backgroundColor: 'rgba(0,0,0,0.07)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  retryBtn: {
    backgroundColor: Colors.red,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  retryBtnText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
});

export default GameOverScreen;