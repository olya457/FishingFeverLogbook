import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Share,
  ImageBackground,
  Image,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSavedStore } from '../../store/savedStore';
import { fishingGuide } from '../../data/fishingGuide';
import { GuideArticle } from '../../types/guide';
import { Colors } from '../../constants/colors';

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max));

type UiConfig = {
  isVerySmall: boolean;
  isSmall: boolean;
  isNarrow: boolean;
  sidePad: number;
  boardWidth: number;
  boardHeight: number;
  boardFont: number;
  boardTop: number;
  listTop: number;
  listBottom: number;
  itemGap: number;
  cardRadius: number;
  titlePadV: number;
  titlePadH: number;
  titleFont: number;
  bodyPad: number;
  bodyFont: number;
  bodyLineHeight: number;
  actionsPadV: number;
  actionsGap: number;
  actionBtnSize: number;
  actionIconSize: number;
};

const buildUi = (width: number, height: number): UiConfig => {
  const isVerySmall = height < 700;
  const isSmall = height < 780;
  const isNarrow = width < 360;

  return {
    isVerySmall,
    isSmall,
    isNarrow,
    sidePad: isNarrow ? 12 : isVerySmall ? 14 : 16,
    boardWidth: clamp(width * (isVerySmall ? 0.7 : 0.74), 230, 420),
    boardHeight: isVerySmall ? 58 : isSmall ? 66 : 76,
    boardFont: isVerySmall ? 15 : isSmall ? 17 : 20,
    boardTop: isVerySmall ? 18 : isSmall ? 22 : 30,
    listTop: isVerySmall ? 8 : isSmall ? 10 : 14,
    listBottom: isVerySmall ? 110 : 140,
    itemGap: isVerySmall ? 8 : isSmall ? 10 : 12,
    cardRadius: isVerySmall ? 18 : isSmall ? 20 : 22,
    titlePadV: isVerySmall ? 12 : 14,
    titlePadH: isVerySmall ? 12 : 14,
    titleFont: isVerySmall ? 13 : isSmall ? 14 : 15,
    bodyPad: isVerySmall ? 14 : 16,
    bodyFont: isVerySmall ? 12 : isSmall ? 13 : 14,
    bodyLineHeight: isVerySmall ? 20 : isSmall ? 22 : 24,
    actionsPadV: isVerySmall ? 10 : 12,
    actionsGap: isVerySmall ? 14 : 16,
    actionBtnSize: isVerySmall ? 42 : 46,
    actionIconSize: isVerySmall ? 18 : 20,
  };
};

const FishingGuideScreen = () => {
  const insets = useSafeAreaInsets();
  const { savedGuideIds, toggleGuide } = useSavedStore();
  const { width, height } = useWindowDimensions();

  const ui = useMemo(() => buildUi(width, height), [width, height]);

  const handleShare = async (item: GuideArticle) => {
    try {
      await Share.share({
        message: `${item.title}\n\n${item.body}`,
      });
    } catch {}
  };

  const renderItem = ({ item }: { item: GuideArticle }) => {
    const isSaved = savedGuideIds.includes(item.id);

    return (
      <View
        style={[
          styles.card,
          {
            borderRadius: ui.cardRadius,
          },
        ]}
      >
        <View
          style={[
            styles.titleBar,
            {
              paddingVertical: ui.titlePadV,
              paddingHorizontal: ui.titlePadH,
            },
          ]}
        >
          <Text
            style={[
              styles.articleTitle,
              {
                fontSize: ui.titleFont,
              },
            ]}
          >
            {item.title}
          </Text>
        </View>

        <Text
          style={[
            styles.body,
            {
              padding: ui.bodyPad,
              fontSize: ui.bodyFont,
              lineHeight: ui.bodyLineHeight,
            },
          ]}
        >
          {item.body}
        </Text>

        <View
          style={[
            styles.cardActions,
            {
              paddingVertical: ui.actionsPadV,
              gap: ui.actionsGap,
            },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.85}
            style={[
              styles.actionBtn,
              {
                width: ui.actionBtnSize,
                height: ui.actionBtnSize,
                borderRadius: ui.actionBtnSize / 2,
              },
            ]}
            onPress={() => handleShare(item)}
          >
            <Text style={{ fontSize: ui.actionIconSize }}>📤</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            style={[
              styles.actionBtn,
              {
                width: ui.actionBtnSize,
                height: ui.actionBtnSize,
                borderRadius: ui.actionBtnSize / 2,
              },
              isSaved ? styles.actionBtnSaved : null,
            ]}
            onPress={() => toggleGuide(item.id)}
          >
            <Text style={{ fontSize: ui.actionIconSize }}>
              {isSaved ? '🔖' : '🏷️'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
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
            marginTop: insets.top + ui.boardTop,
            height: ui.boardHeight,
            width: ui.boardWidth,
          },
        ]}
      >
        <Image
          source={require('../../assets/images/ui/header_board.png')}
          style={styles.headerBoard}
          resizeMode="stretch"
        />
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={[
            styles.headerText,
            {
              fontSize: ui.boardFont,
            },
          ]}
        >
          Fishing Guide
        </Text>
      </View>

      <FlatList
        data={fishingGuide}
        keyExtractor={(item: GuideArticle) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: ui.sidePad,
          paddingTop: ui.listTop,
          paddingBottom: insets.bottom + ui.listBottom,
        }}
        ItemSeparatorComponent={() => <View style={{ height: ui.itemGap }} />}
      />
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
    overflow: 'visible',
  },

  headerBoard: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },

  headerText: {
    color: Colors.white,
    fontWeight: 'bold',
    textAlign: 'center',
    zIndex: 1,
    paddingHorizontal: 44,
    textShadowColor: 'rgba(0,0,0,0.45)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },

  card: {
    backgroundColor: 'rgba(255,255,255,0.93)',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },

  titleBar: {
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  articleTitle: {
    color: Colors.white,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  body: {
    color: Colors.text,
  },

  cardActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },

  actionBtn: {
    backgroundColor: 'rgba(0,0,0,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionBtnSaved: {
    backgroundColor: Colors.primary,
  },
});

export default FishingGuideScreen;