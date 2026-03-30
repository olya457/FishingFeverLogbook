import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
  Share,
  ScrollView,
  Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../navigation/types';
import { useSavedStore } from '../../store/savedStore';
import { Colors } from '../../constants/colors';

const { width, height } = Dimensions.get('window');
const isSmall = height < 700;
const isMedium = height >= 700 && height < 800;

const tips = [
  'Fish are most active during early morning and late evening.',
  'Falling pressure often increases bite activity.',
  'Match your bait size to the target fish size.',
  'Quiet movement near the shore improves your chances.',
  'Cloudy days can produce better results than bright sun.',
  "Change lure color if there's no bite after 20 minutes.",
  'Fish often stay near underwater structures and drop-offs.',
  'Use lighter line in clear water for more strikes.',
  'Wind pushing toward the shore usually improves fishing spots.',
  'Keep your hooks sharp — dull hooks lose fish.',
  'Fish deeper during hot midday hours.',
  'Slow down your retrieve when the water is cold.',
  'Natural bait often works best in pressured waters.',
  'Watch for birds — they often reveal active fish areas.',
  'After rain, focus on slightly murky water zones.',
  'Try the edges between shallow and deep water first.',
  'A steady retrieve is often better than constant twitching.',
  'Fish tend to face into the current — cast upstream.',
  'Downsizing your lure can trigger hesitant fish.',
  'Always check your drag before the first cast.',
  'Cast near structures like rocks, weeds, or fallen trees where fish often hide.',
  'Use smaller bait if fish seem cautious or inactive.',
  'Try fishing along the shoreline during early morning hours.',
  'When fishing in rivers, cast upstream and let the bait drift naturally.',
  'Keep your movements slow to avoid scaring nearby fish.',
  'Bright lure colors can work better in murky water.',
  'Natural bait often attracts fish more effectively in pressured waters.',
  'Look for areas where water depth changes suddenly.',
  'Fish tend to gather where insects fall onto the water surface.',
  'Use lighter tackle when targeting smaller fish species.',
  'After catching one fish, cast again in the same spot — others may be nearby.',
  'Pay attention to underwater shadows where fish may hide.',
  'Try fishing during cloudy days when fish often move closer to shore.',
  'A slow and steady retrieve can trigger more bites.',
  'If bites stop, change your lure color before moving to another spot.',
  'Fishing near submerged plants often increases your chances.',
  'Avoid casting directly on top of fish activity; cast slightly beyond it.',
  'Use a leader line when fishing for fish with sharp teeth.',
  'Fish often gather near places where streams enter lakes.',
  'Keep a variety of lures with you to adapt to changing conditions.',
];

const quizFacts = [
  { id: '1', emoji: '🐟', text: 'Fish can detect vibrations through their lateral line system.' },
  { id: '2', emoji: '🎣', text: 'The largest freshwater fish ever caught was a giant stingray at 300 kg.' },
  { id: '3', emoji: '🌊', text: 'Most fish are cold-blooded and rely on water temperature to regulate body heat.' },
  { id: '4', emoji: '🪱', text: 'Earthworms remain one of the most effective natural baits for freshwater fishing.' },
  { id: '5', emoji: '🌅', text: 'Dawn and dusk are peak feeding times for most freshwater species.' },
  { id: '6', emoji: '🌧️', text: 'Light rain often improves fishing by reducing surface glare and adding oxygen.' },
  { id: '7', emoji: '🎯', text: 'Accurate casting near cover increases catch rates by up to 60%.' },
  { id: '8', emoji: '🔊', text: 'Loud noises above water transmit as vibrations and scare fish away.' },
  { id: '9', emoji: '🌿', text: 'Weed beds provide both food and shelter — prime locations for predators.' },
  { id: '10', emoji: '🧲', text: 'Bright colored lures work better in murky water; natural colors in clear water.' },
];

const today = new Date();
const dateStr = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${today.getFullYear()}`;

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const vs = height < 640;
const sm = height < 740;
const boardW = Math.min(width * 0.65, 400);
const boardH = vs ? 46 : sm ? 54 : 62;
const boardText = vs ? 16 : sm ? 19 : 22;

const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const { savedTipIds = [], toggleTip } = useSavedStore();

  const dailyIndex = today.getDate() % tips.length;
  const [tipIndex, setTipIndex] = useState(dailyIndex);
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(today.getDate());

  const currentTip = tips[tipIndex];
  const tipId = String(tipIndex + 1);
  const isSaved = savedTipIds?.includes(tipId) ?? false;

  const fs = (big: number, med: number, sm: number) =>
    isSmall ? sm : isMedium ? med : big;
  const sp = (big: number, med: number, sm: number) =>
    isSmall ? sm : isMedium ? med : big;

  const handleNextTip = () => setTipIndex(i => (i + 1) % tips.length);
  const handleShare = async () => await Share.share({ message: currentTip });

  const getDaysInMonth = (month: number, year: number) =>
    new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month: number, year: number) =>
    new Date(year, month, 1).getDay();

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(calMonth, calYear);
    const firstDay = getFirstDayOfMonth(calMonth, calYear);
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let i = 1; i <= daysInMonth; i++) cells.push(i);

    return (
      <Modal
        visible={calendarVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCalendarVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setCalendarVisible(false)}
        >
          <View style={styles.calendarBox}>
            <View style={styles.calHeader}>
              <TouchableOpacity onPress={() => {
                if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
                else setCalMonth(m => m - 1);
              }}>
                <Text style={styles.calArrow}>‹</Text>
              </TouchableOpacity>
              <Text style={styles.calTitle}>{MONTHS[calMonth]} {calYear}</Text>
              <TouchableOpacity onPress={() => {
                if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
                else setCalMonth(m => m + 1);
              }}>
                <Text style={styles.calArrow}>›</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.calDaysRow}>
              {DAYS.map(d => <Text key={d} style={styles.calDayName}>{d}</Text>)}
            </View>
            <View style={styles.calGrid}>
              {cells.map((day, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[
                    styles.calCell,
                    day === selectedDate &&
                    calMonth === today.getMonth() &&
                    calYear === today.getFullYear()
                      ? styles.calCellSelected
                      : undefined,
                  ]}
                  onPress={() => {
                    if (day) { setSelectedDate(day); setCalendarVisible(false); }
                  }}
                  disabled={!day}
                >
                  <Text style={[
                    styles.calCellText,
                    day === today.getDate() &&
                    calMonth === today.getMonth() &&
                    calYear === today.getFullYear()
                      ? styles.calCellToday
                      : undefined,
                    day === selectedDate ? styles.calCellSelectedText : undefined,
                  ]}>
                    {day ?? ''}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    );
  };

  return (
    <ImageBackground
      source={require('../../assets/images/backgrounds/home_bg.png')}
      style={styles.container}
      resizeMode="cover"
    >

      <View style={[styles.headerWrapper, {
        marginTop: insets.top + (vs ? 6 : sm ? 10 : 16),
        height: boardH,
        width: boardW,
      }]}>
        <Image
          source={require('../../assets/images/ui/header_board.png')}
          style={styles.boardImg}
          resizeMode="contain"
        />
        <Text style={[styles.headerText, { fontSize: boardText }]}>
          Home
        </Text>
      </View>


      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop: vs ? 8 : sm ? 10 : 14,
            paddingBottom: insets.bottom + 90,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >

        <View style={[styles.tipCard, { marginBottom: sp(14, 11, 8) }]}>
          <View style={styles.tipLabelRow}>
            <Text style={[styles.tipLabel, { fontSize: fs(13, 12, 11) }]}>Daily Tip</Text>
          </View>

          <View style={[styles.tipBody, { paddingVertical: sp(12, 10, 8) }]}>
            <Image
              source={require('../../assets/images/ui/fish_icon.png')}
              style={{ width: sp(64, 56, 48), height: sp(64, 56, 48) }}
              resizeMode="contain"
            />
            <Text style={[styles.tipText, { fontSize: fs(14, 13, 12), lineHeight: fs(20, 18, 17) }]}>
              {currentTip}
            </Text>
          </View>

          <View style={[styles.tipActions, { paddingBottom: sp(12, 10, 8) }]}>
            <TouchableOpacity style={styles.actionBtn} onPress={handleShare}>
              <Text style={styles.actionIcon}>📤</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.nextTipBtn} onPress={handleNextTip}>
              <Text style={[styles.nextTipText, { fontSize: fs(14, 13, 12) }]}>Next Tip</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={() => toggleTip(tipId)}>
              <Text style={styles.actionIcon}>{isSaved ? '🔖' : '🏷️'}</Text>
            </TouchableOpacity>
          </View>
        </View>

  
        <TouchableOpacity
          style={[styles.locationRow, { paddingVertical: sp(10, 8, 7), marginBottom: sp(14, 11, 8) }]}
          onPress={() => setCalendarVisible(true)}
          activeOpacity={0.8}
        >
          <Text style={[styles.locationText, { fontSize: fs(15, 13, 12) }]}>Vinnytsia</Text>
          <View style={styles.locationRight}>
            <Text style={[styles.dateText, { fontSize: fs(13, 12, 11) }]}>{dateStr}</Text>
            <Text style={styles.calIcon}>📅</Text>
          </View>
        </TouchableOpacity>


        <Text style={[styles.sectionTitle, { fontSize: fs(16, 15, 14) }]}>
          🎣 Did You Know?
        </Text>
        {quizFacts.map(fact => (
          <View key={fact.id} style={[styles.factCard, { marginBottom: sp(10, 8, 7) }]}>
            <Text style={styles.factEmoji}>{fact.emoji}</Text>
            <Text style={[styles.factText, { fontSize: fs(13, 12, 11) }]}>{fact.text}</Text>
          </View>
        ))}
      </ScrollView>

      {renderCalendar()}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },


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
    fontWeight: 'bold',
    color: Colors.white,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    zIndex: 1,
  },

  scroll: { alignItems: 'center', paddingHorizontal: 16 },

  tipCard: {
    width: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  tipLabelRow: { paddingHorizontal: 14, paddingTop: 10, paddingBottom: 4 },
  tipLabel: {
    fontWeight: 'bold',
    color: Colors.white,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    overflow: 'hidden',
  },
  tipBody: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 12 },
  tipText: { flex: 1, color: Colors.white, fontWeight: '500' },
  tipActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingTop: 4,
    gap: 8,
  },
  actionBtn: {
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderRadius: 10,
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: { fontSize: 16 },
  nextTipBtn: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 10,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextTipText: { color: Colors.white, fontWeight: 'bold' },

  locationRow: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationText: { color: Colors.white, fontWeight: '600' },
  locationRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dateText: { color: Colors.white },
  calIcon: { fontSize: 16 },

  sectionTitle: {
    alignSelf: 'flex-start',
    color: Colors.white,
    fontWeight: 'bold',
    marginBottom: 10,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  factCard: {
    width: '100%',
    backgroundColor: 'rgba(255,140,0,0.85)',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  factEmoji: { fontSize: 28 },
  factText: { flex: 1, color: Colors.white, lineHeight: 18, fontWeight: '500' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarBox: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    width: width * 0.88,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  calHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  calArrow: { fontSize: 28, color: Colors.primary, fontWeight: 'bold', paddingHorizontal: 8 },
  calTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text },
  calDaysRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 8 },
  calDayName: { width: 36, textAlign: 'center', fontSize: 12, color: '#888', fontWeight: '600' },
  calGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  calCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  calCellSelected: { backgroundColor: Colors.primary },
  calCellText: { fontSize: 14, color: Colors.text },
  calCellToday: { color: Colors.primary, fontWeight: 'bold' },
  calCellSelectedText: { color: Colors.white, fontWeight: 'bold' },
});

export default HomeScreen;