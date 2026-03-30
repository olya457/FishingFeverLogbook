import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../navigation/types';
import { useLogbookStore } from '../../store/logbookStore';
import { Colors } from '../../constants/colors';

const { width, height } = Dimensions.get('window');
const isSmall = height < 700;
const isMedium = height >= 700 && height < 800;

const LogbookScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { catches } = useLogbookStore();
  const insets = useSafeAreaInsets();

  const fs = (big: number, med: number, sm: number) =>
    isSmall ? sm : isMedium ? med : big;
  const sp = (big: number, med: number, sm: number) =>
    isSmall ? sm : isMedium ? med : big;

  const boardHeight = sp(76, 68, 58);
  const boardWidth = width * sp(0.78, 0.74, 0.7);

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
            marginTop: insets.top + 30,
            height: boardHeight,
            width: boardWidth,
          },
        ]}
      >
        <Image
          source={require('../../assets/images/ui/header_board.png')}
          style={[StyleSheet.absoluteFillObject]}
          resizeMode="stretch"
        />
        <Text style={[styles.headerText, { fontSize: fs(20, 17, 15) }]}>
          Fisherman Logbook
        </Text>
      </View>

      {catches.length === 0 ? (
        <View style={[styles.empty, { paddingTop: sp(24, 18, 14) }]}>
          <View style={[styles.emptyCard, { padding: sp(16, 14, 12) }]}>
            <Image
              source={require('../../assets/images/ui/fisherman_character.png')}
              style={{
                width: sp(110, 95, 80),
                height: sp(130, 115, 100),
              }}
              resizeMode="contain"
            />
            <View style={styles.emptyTextBlock}>
              <Text
                style={[
                  styles.emptyText,
                  {
                    fontSize: fs(14, 13, 12),
                    lineHeight: fs(22, 19, 17),
                  },
                ]}
              >
                Ready to record your catch? Add the fish details, location, and a photo to keep your fishing log complete.
              </Text>
            </View>
          </View>
        </View>
      ) : (
        <FlatList
          data={catches}
          keyExtractor={item => item.id}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: insets.bottom + 150, gap: sp(10, 8, 7) },
          ]}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('LogbookEdit', { id: item.id })}
            >
              <View
                style={[
                  styles.cardImagePlaceholder,
                  {
                    width: sp(70, 62, 56),
                    height: sp(70, 62, 56),
                  },
                ]}
              >
                {item.photoUri ? (
                  <Image
                    source={{ uri: item.photoUri }}
                    style={[
                      styles.cardPhoto,
                      {
                        width: sp(70, 62, 56),
                        height: sp(70, 62, 56),
                      },
                    ]}
                    resizeMode="cover"
                  />
                ) : (
                  <Text style={{ fontSize: sp(32, 28, 24) }}>🐟</Text>
                )}
              </View>

              <View style={styles.cardInfo}>
                <Text
                  style={[styles.cardTitle, { fontSize: fs(15, 14, 13) }]}
                  numberOfLines={1}
                >
                  {item.fishType}
                </Text>
                {item.location ? (
                  <Text
                    style={[styles.cardSub, { fontSize: fs(12, 11, 10) }]}
                    numberOfLines={1}
                  >
                    📍 {item.location}
                  </Text>
                ) : null}
                <Text style={[styles.cardSub, { fontSize: fs(12, 11, 10) }]}>
                  📅 {item.date}
                </Text>
                <TouchableOpacity
                  style={[
                    styles.openBtn,
                    {
                      paddingVertical: sp(4, 3, 3),
                      paddingHorizontal: sp(12, 10, 9),
                    },
                  ]}
                  onPress={() => navigation.navigate('LogbookEdit', { id: item.id })}
                >
                  <Text style={[styles.openBtnText, { fontSize: fs(12, 11, 10) }]}>
                    Open
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.cardRight}>
                <Text style={styles.cardCalIcon}>📅</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      <View style={[styles.footer, { paddingBottom: insets.bottom + sp(12, 10, 8) + 110 }]}>
        <TouchableOpacity
          style={[styles.addBtn, { paddingVertical: sp(16, 13, 11) }]}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('LogbookAdd')}
        >
          <Text style={[styles.addBtnText, { fontSize: fs(16, 15, 14) }]}>
            + Add Catch
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },

  headerWrapper: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
    overflow: 'hidden',
    borderRadius: 12,
  },
  headerText: {
    color: Colors.white,
    fontWeight: 'bold',
    textAlign: 'center',
    zIndex: 1,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },

  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 16,
  },
  emptyCard: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  emptyTextBlock: { flex: 1 },
  emptyText: {
    color: Colors.white,
    fontWeight: '500',
  },

  list: { padding: 12 },
  card: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 14,
    padding: 10,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImagePlaceholder: {
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.07)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  cardPhoto: {
    borderRadius: 10,
  },
  cardInfo: { flex: 1, gap: 3 },
  cardTitle: {
    fontWeight: 'bold',
    color: Colors.text,
  },
  cardSub: { color: '#555' },
  openBtn: {
    marginTop: 4,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  openBtnText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
  cardRight: { alignItems: 'flex-end' },
  cardCalIcon: { fontSize: 16 },

  footer: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  addBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  addBtnText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
});

export default LogbookScreen;