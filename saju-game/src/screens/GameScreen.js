import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, StatusBar,
} from 'react-native';
import { LIFE_EVENTS } from '../utils/events';

function StatBar({ value, color, label }) {
  const filled = Math.max(0, Math.floor(value / 10));
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 2 }}>
      <Text style={{ color: '#CCC', fontFamily: 'monospace', fontSize: 11, width: 60 }}>{label}</Text>
      <Text style={{ color, fontFamily: 'monospace', fontSize: 11 }}>
        {'█'.repeat(filled)}{'░'.repeat(10 - filled)} {value}%
      </Text>
    </View>
  );
}

export default function GameScreen({ route, navigation }) {
  const { name, saju, initialWealth, initialHealth, initialHappiness } = route.params;

  const [eventIdx, setEventIdx] = useState(0);
  const [wealth, setWealth] = useState(initialWealth);
  const [health, setHealth] = useState(initialHealth);
  const [happiness, setHappiness] = useState(initialHappiness);
  const [phase, setPhase] = useState('choice'); // 'choice' | 'outcome'
  const [outcomeStory, setOutcomeStory] = useState('');
  const [history, setHistory] = useState([]);

  const clamp = v => Math.max(0, Math.min(100, v));
  const event = LIFE_EVENTS[eventIdx];
  const isLastEvent = eventIdx + 1 >= LIFE_EVENTS.length;

  const handleChoice = (idx) => {
    const choice = event.choices[idx];
    let dW = choice.wealth ?? 0;
    let dH = choice.health ?? 0;
    let dHappy = choice.happiness ?? 0;
    let story = event.stories[idx];

    // Risk calculation
    if (choice.risk && Math.random() * 100 < choice.risk.chance) {
      dW += choice.risk.wealth ?? 0;
      dHappy += choice.risk.happiness ?? 0;
      story = choice.risk.story;
    }

    const newW = clamp(wealth + dW);
    const newH = clamp(health + dH);
    const newHappy = clamp(happiness + dHappy);

    setWealth(newW);
    setHealth(newH);
    setHappiness(newHappy);
    setOutcomeStory(story);
    setHistory(prev => [...prev, { age: event.age, title: event.title, story, choiceText: event.choices[idx].text }]);
    setPhase('outcome');
  };

  const handleNext = () => {
    if (health <= 0 || isLastEvent) {
      navigation.navigate('Result', {
        name,
        saju,
        finalWealth: wealth,
        finalHealth: health,
        finalHappiness: happiness,
        history,
      });
    } else {
      setEventIdx(e => e + 1);
      setPhase('choice');
    }
  };

  // 사망 체크
  if (health <= 0 && phase === 'outcome') {
    return (
      <View style={styles.container}>
        <StatusBar hidden />
        <View style={styles.gameOverBox}>
          <Text style={styles.gameOverTitle}>{'━'.repeat(25)}</Text>
          <Text style={styles.gameOverEmoji}>💀</Text>
          <Text style={styles.gameOverText}>사 망</Text>
          <Text style={styles.gameOverSub}>{event.age}세에 생을 마감했습니다...</Text>
          <Text style={styles.gameOverStory}>{outcomeStory}</Text>
          <Text style={styles.gameOverTitle}>{'━'.repeat(25)}</Text>
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
            <Text style={styles.nextBtnText}>▶ 결과 보기</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar hidden />

      {/* 상태창 */}
      <View style={styles.statusBox}>
        <Text style={styles.statusName}>【 {name} 】  {event.age}세</Text>
        <StatBar value={wealth} color="#FFD700" label="💰 재산:" />
        <StatBar value={health} color="#FF4444" label="❤️ 체력:" />
        <StatBar value={happiness} color="#00FF41" label="😊 행복:" />
        <Text style={styles.progressText}>
          이벤트 {eventIdx + 1} / {LIFE_EVENTS.length}
        </Text>
      </View>

      {/* 이벤트 박스 */}
      <View style={styles.eventBox}>
        <Text style={styles.eventTitle}>{event.title}</Text>
        <Text style={styles.ageTag}>◆ {event.age}세의 이야기 ◆</Text>
        <Text style={styles.eventStory}>{event.story}</Text>
      </View>

      {phase === 'choice' ? (
        <View style={styles.choiceBox}>
          <Text style={styles.choiceHeader}>{'─── 선택하세요 ───'}</Text>
          {event.choices.map((choice, i) => (
            <TouchableOpacity
              key={i}
              style={styles.choiceBtn}
              onPress={() => handleChoice(i)}
              activeOpacity={0.7}
            >
              <Text style={styles.choiceBtnText}>
                {['① ', '② ', '③ '][i]}{choice.text}
              </Text>
              {choice.risk && (
                <Text style={styles.riskTag}>⚠ 위험 선택</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={styles.outcomeBox}>
          <Text style={styles.outcomeHeader}>◆◆ 결 과 ◆◆</Text>
          <Text style={styles.outcomeStory}>{outcomeStory}</Text>
          <View style={styles.statsAfter}>
            <Text style={styles.statAfterText}>현재 상태</Text>
            <StatBar value={wealth} color="#FFD700" label="💰 재산:" />
            <StatBar value={health} color="#FF4444" label="❤️ 체력:" />
            <StatBar value={happiness} color="#00FF41" label="😊 행복:" />
          </View>
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
            <Text style={styles.nextBtnText}>
              {isLastEvent || health <= 0 ? '★ 결과 보기 ★' : '▶ 계속하기'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000010' },
  content: { padding: 12, paddingBottom: 50 },

  // 상태창
  statusBox: {
    borderWidth: 1, borderColor: '#FF6600', padding: 10,
    marginBottom: 12, backgroundColor: '#050520',
  },
  statusName: {
    color: '#FFD700', fontSize: 15, fontWeight: 'bold',
    fontFamily: 'monospace', marginBottom: 6,
  },
  progressText: {
    color: '#555', fontSize: 11, fontFamily: 'monospace',
    textAlign: 'right', marginTop: 4,
  },

  // 이벤트
  eventBox: {
    borderWidth: 2, borderColor: '#FF6600', padding: 15,
    marginBottom: 12, backgroundColor: '#050520',
  },
  eventTitle: {
    color: '#FFD700', fontSize: 18, fontWeight: 'bold',
    fontFamily: 'monospace', textAlign: 'center',
  },
  ageTag: {
    color: '#888', fontSize: 12, fontFamily: 'monospace',
    textAlign: 'center', marginVertical: 6,
  },
  eventStory: {
    color: '#FFFFFF', fontSize: 15, fontFamily: 'monospace',
    lineHeight: 24, marginTop: 5,
  },

  // 선택지
  choiceBox: { marginBottom: 12 },
  choiceHeader: {
    color: '#00FF41', fontSize: 14, fontFamily: 'monospace',
    marginBottom: 10, textAlign: 'center',
  },
  choiceBtn: {
    borderWidth: 1, borderColor: '#FF6600', padding: 14,
    marginVertical: 5, backgroundColor: '#0A0A2A',
  },
  choiceBtnText: { color: '#FFFFFF', fontSize: 15, fontFamily: 'monospace', lineHeight: 22 },
  riskTag: { color: '#FF4500', fontSize: 11, fontFamily: 'monospace', marginTop: 4 },

  // 결과
  outcomeBox: {
    borderWidth: 2, borderColor: '#00FF41', padding: 15,
    marginBottom: 12, backgroundColor: '#001500',
  },
  outcomeHeader: {
    color: '#00FF41', fontSize: 17, fontWeight: 'bold',
    fontFamily: 'monospace', textAlign: 'center', marginBottom: 10,
  },
  outcomeStory: {
    color: '#FFFFFF', fontSize: 15, fontFamily: 'monospace',
    lineHeight: 24, marginBottom: 12,
  },
  statsAfter: {
    borderTopWidth: 1, borderColor: '#333', paddingTop: 10, marginBottom: 10,
  },
  statAfterText: {
    color: '#555', fontSize: 11, fontFamily: 'monospace', marginBottom: 5,
  },
  nextBtn: {
    borderWidth: 2, borderColor: '#00FF41', padding: 14,
    alignItems: 'center', backgroundColor: '#001500',
  },
  nextBtnText: { color: '#00FF41', fontSize: 16, fontWeight: 'bold', fontFamily: 'monospace' },

  // 게임오버
  gameOverBox: {
    flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30,
  },
  gameOverTitle: { color: '#FF0000', fontFamily: 'monospace', fontSize: 14 },
  gameOverEmoji: { fontSize: 60, marginVertical: 15 },
  gameOverText: {
    color: '#FF0000', fontSize: 36, fontWeight: 'bold',
    fontFamily: 'monospace', letterSpacing: 10,
  },
  gameOverSub: { color: '#FF6600', fontSize: 14, fontFamily: 'monospace', marginTop: 10 },
  gameOverStory: {
    color: '#AAAAAA', fontSize: 14, fontFamily: 'monospace',
    textAlign: 'center', marginVertical: 15, lineHeight: 22,
  },
});
