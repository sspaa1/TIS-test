import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, StatusBar,
} from 'react-native';
import { calculateSaju, WEALTH_CLASSES, ELEMENT_INFO } from '../utils/saju';

function StatBar({ value, color }) {
  const filled = Math.floor(value / 10);
  return (
    <Text style={{ color, fontFamily: 'monospace', fontSize: 13 }}>
      {'█'.repeat(filled)}{'░'.repeat(10 - filled)} {value}%
    </Text>
  );
}

export default function SajuScreen({ route, navigation }) {
  const { name, year, month, day, hour } = route.params;
  const saju = calculateSaju(year, month, day, hour);
  const wealthInfo = WEALTH_CLASSES[saju.wealthClass];

  const handleStartGame = () => {
    navigation.navigate('Game', {
      name,
      saju,
      initialWealth: saju.initialWealth,
      initialHealth: 80,
      initialHappiness: 70,
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar hidden />

      {/* Header */}
      <Text style={styles.title}>◆◆ {name}의 사주팔자 ◆◆</Text>
      <Text style={styles.subtitle}>{year}년 {month}월 {day}일 {hour}시생</Text>
      <Text style={styles.subtitle}>띠: {saju.zodiac}띠  |  일간: {saju.dayMasterStem}({saju.dayMasterElem})</Text>

      {/* 사주 4기둥 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>━━ 사 주 팔 자 ━━</Text>
        <View style={styles.table}>
          {[3, 2, 1, 0].map(i => {
            const p = saju.pillars[i];
            const sColor = ELEMENT_INFO[p.stemElem].color;
            const bColor = ELEMENT_INFO[p.branchElem].color;
            return (
              <View key={i} style={styles.pillar}>
                <Text style={styles.pillarLabel}>{p.label}</Text>
                <View style={[styles.stemBox, { borderColor: sColor }]}>
                  <Text style={[styles.pillarChar, { color: sColor }]}>{p.stem}</Text>
                  <Text style={styles.pillarElemText}>{p.stemElem}</Text>
                </View>
                <View style={[styles.branchBox, { borderColor: bColor }]}>
                  <Text style={[styles.pillarChar, { color: bColor }]}>{p.branch}</Text>
                  <Text style={styles.pillarElemText}>{p.branchElem}</Text>
                </View>
              </View>
            );
          })}
        </View>
        <Text style={styles.tableNote}>← 시주  일주  월주  년주 →</Text>
      </View>

      {/* 오행 분포 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>━━ 오 행 분 포 ━━</Text>
        {Object.entries(ELEMENT_INFO).map(([elem, info]) => {
          const cnt = saju.elements[elem];
          const bar = '█'.repeat(cnt) + '░'.repeat(Math.max(0, 4 - cnt));
          return (
            <Text key={elem} style={[styles.elemRow, { color: info.color }]}>
              {info.emoji} {info.name}: {bar} ({cnt}개)
            </Text>
          );
        })}
      </View>

      {/* 타고난 계층 */}
      <View style={[styles.wealthBox, { borderColor: wealthInfo.color }]}>
        <Text style={styles.sectionTitle}>━━ 타 고 난 운 명 ━━</Text>
        <Text style={styles.wealthEmoji}>{wealthInfo.emoji}</Text>
        <Text style={[styles.wealthName, { color: wealthInfo.color }]}>
          {wealthInfo.name}으로 태어남!
        </Text>
        <Text style={styles.wealthDesc}>{wealthInfo.description}</Text>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>💰 초기 재산: </Text>
          <StatBar value={saju.initialWealth} color={wealthInfo.color} />
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>❤️ 초기 체력: </Text>
          <StatBar value={80} color="#FF4444" />
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>😊 초기 행복: </Text>
          <StatBar value={70} color="#00FF41" />
        </View>
      </View>

      {/* 사주 특성 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>━━ 사 주 특 성 ━━</Text>
        <Text style={styles.traitText}>💼 유리한 직업: {saju.trait.career}</Text>
        <Text style={styles.traitText}>✅ 행운:       {saju.trait.lucky}</Text>
        <Text style={styles.traitText}>⚠️  주의:       {saju.trait.avoid}</Text>
        <Text style={styles.traitText}>🏥 건강 주의:  {saju.trait.health}</Text>
        <Text style={styles.traitText}>💫 재성({saju.wealthElem}): {saju.wealthStars}개</Text>
      </View>

      {/* 주의사항 */}
      {saju.risks.length > 0 && (
        <View style={styles.riskSection}>
          <Text style={styles.sectionTitle}>━━ ⚠️ 주 의 사 항 ━━</Text>
          {saju.risks.map((r, i) => (
            <Text key={i} style={styles.riskText}>{r}</Text>
          ))}
        </View>
      )}

      <TouchableOpacity style={styles.startBtn} onPress={handleStartGame}>
        <Text style={styles.startBtnText}>★ 인생 시작! ★</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backBtn}>◀ 다시 입력</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000010' },
  content: { alignItems: 'center', padding: 15, paddingBottom: 50 },
  title: { color: '#FFD700', fontSize: 20, fontWeight: 'bold', fontFamily: 'monospace', marginTop: 15 },
  subtitle: { color: '#888', fontSize: 12, fontFamily: 'monospace', marginTop: 4 },
  section: {
    width: '100%', borderWidth: 1, borderColor: '#FF6600',
    padding: 12, marginVertical: 8, backgroundColor: '#050520',
  },
  sectionTitle: {
    color: '#FF6600', fontSize: 14, fontWeight: 'bold',
    fontFamily: 'monospace', textAlign: 'center', marginBottom: 12,
  },
  table: {
    flexDirection: 'row', justifyContent: 'space-around',
  },
  pillar: { alignItems: 'center', flex: 1 },
  pillarLabel: { color: '#888', fontSize: 11, fontFamily: 'monospace', marginBottom: 4 },
  stemBox: { borderWidth: 1, padding: 4, marginBottom: 3, alignItems: 'center', minWidth: 42 },
  branchBox: { borderWidth: 1, padding: 4, alignItems: 'center', minWidth: 42 },
  pillarChar: { fontSize: 30, fontWeight: 'bold' },
  pillarElemText: { color: '#555', fontSize: 9, fontFamily: 'monospace' },
  tableNote: { color: '#555', fontSize: 11, fontFamily: 'monospace', textAlign: 'center', marginTop: 8 },
  elemRow: { fontSize: 14, fontFamily: 'monospace', marginVertical: 3, lineHeight: 22 },
  wealthBox: {
    width: '100%', borderWidth: 2, padding: 15,
    marginVertical: 10, alignItems: 'center', backgroundColor: '#050520',
  },
  wealthEmoji: { fontSize: 45, marginVertical: 8 },
  wealthName: { fontSize: 22, fontWeight: 'bold', fontFamily: 'monospace' },
  wealthDesc: {
    color: '#AAAAAA', fontSize: 13, textAlign: 'center',
    marginVertical: 8, fontFamily: 'monospace', lineHeight: 20,
  },
  statRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4, width: '100%' },
  statLabel: { color: '#CCC', fontSize: 12, fontFamily: 'monospace', width: 90 },
  traitText: { color: '#CCC', fontSize: 13, fontFamily: 'monospace', marginVertical: 3, lineHeight: 20 },
  riskSection: {
    width: '100%', borderWidth: 1, borderColor: '#FF4500',
    padding: 12, marginVertical: 8, backgroundColor: '#100505',
  },
  riskText: { color: '#FF6600', fontSize: 13, fontFamily: 'monospace', marginVertical: 3 },
  startBtn: {
    backgroundColor: '#1A1A00', borderWidth: 2, borderColor: '#FFD700',
    paddingVertical: 15, paddingHorizontal: 40, marginVertical: 15,
  },
  startBtnText: { color: '#FFD700', fontSize: 20, fontWeight: 'bold', fontFamily: 'monospace' },
  backBtn: { color: '#666', fontSize: 13, fontFamily: 'monospace', marginBottom: 10 },
});
