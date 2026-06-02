import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, StatusBar,
} from 'react-native';
import { WEALTH_CLASSES, ELEMENT_INFO } from '../utils/saju';

const GRADES = [
  { min: 0, grade: 'F', label: '극빈자', color: '#8B4513', emoji: '💀' },
  { min: 20, grade: 'D', label: '하층민', color: '#888888', emoji: '😰' },
  { min: 38, grade: 'C', label: '서민', color: '#4169E1', emoji: '😐' },
  { min: 52, grade: 'B', label: '중산층', color: '#00AA00', emoji: '😊' },
  { min: 67, grade: 'A', label: '상류층', color: '#9B59B6', emoji: '😄' },
  { min: 82, grade: 'S', label: '최상위층', color: '#FFD700', emoji: '🏆' },
];

function getGrade(w, h, happy) {
  const avg = Math.floor((w + h + happy) / 3);
  let g = GRADES[0];
  for (const grade of GRADES) {
    if (avg >= grade.min) g = grade;
  }
  return { ...g, avg };
}

function StatBar({ value, color }) {
  const filled = Math.max(0, Math.floor(value / 10));
  return (
    <Text style={{ color, fontFamily: 'monospace', fontSize: 13 }}>
      {'█'.repeat(filled)}{'░'.repeat(10 - filled)} {value}%
    </Text>
  );
}

export default function ResultScreen({ route, navigation }) {
  const { name, saju, finalWealth, finalHealth, finalHappiness, history } = route.params;
  const result = getGrade(finalWealth, finalHealth, finalHappiness);
  const wealthInfo = WEALTH_CLASSES[saju.wealthClass];

  const getSajuConclusion = () => {
    const lines = [];
    const e = saju.dayMasterElem;

    const elemAdvice = {
      목: [
        '목(木) 일간: 성장과 도전의 사주입니다.',
        '끊임없이 나아가는 힘이 당신의 무기입니다.',
        '봄처럼 새로운 시작을 두려워 말고 도전하세요.',
      ],
      화: [
        '화(火) 일간: 열정과 카리스마의 사주입니다.',
        '사람들을 끌어모으는 매력이 있습니다.',
        '너무 빨리 타오르지 않도록 체력 관리가 중요합니다.',
      ],
      토: [
        '토(土) 일간: 신뢰와 안정의 사주입니다.',
        '사람들이 당신을 의지하고 따릅니다.',
        '중심을 잡는 능력으로 위기에 강한 타입입니다.',
      ],
      금: [
        '금(金) 일간: 정의와 결단의 사주입니다.',
        '원칙을 지키는 강직한 성격을 가졌습니다.',
        '날카로운 판단력으로 어떤 상황도 돌파합니다.',
      ],
      수: [
        '수(水) 일간: 지혜와 유연함의 사주입니다.',
        '어떤 환경에도 적응하는 놀라운 능력이 있습니다.',
        '깊은 지혜로 남들이 못 보는 것을 봅니다.',
      ],
    };

    lines.push(...(elemAdvice[e] || []));

    if (saju.wealthStars === 0) {
      lines.push('▸ 재성 없음: 돈보다 명예와 전문성이 맞습니다.');
      lines.push('▸ 사업보다 전문직·공직이 더 적합합니다.');
    } else if (saju.wealthStars >= 3) {
      lines.push('▸ 재성 과다: 돈복은 있으나 관리가 핵심입니다.');
      lines.push('▸ 사기·횡령 피해를 각별히 조심하세요.');
    } else {
      lines.push('▸ 재성 적당: 균형 잡힌 재물운을 가졌습니다.');
      lines.push('▸ 꾸준함이 재산을 불립니다.');
    }

    lines.push(`▸ 행운 방위: ${saju.trait.lucky}`);
    lines.push(`▸ 추천 직업: ${saju.trait.career}`);

    return lines;
  };

  const advice = getSajuConclusion();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar hidden />

      <Text style={styles.border}>{'╔' + '═'.repeat(28) + '╗'}</Text>
      <Text style={styles.titleLine}>{'║' + `  ${name}의 인생 결산  `.padEnd(28) + '║'}</Text>
      <Text style={styles.border}>{'╚' + '═'.repeat(28) + '╝'}</Text>

      {/* 최종 등급 */}
      <View style={[styles.gradeBox, { borderColor: result.color }]}>
        <Text style={styles.gradeEmoji}>{result.emoji}</Text>
        <Text style={[styles.gradeLabel, { color: result.color }]}>{result.grade} 등급</Text>
        <Text style={[styles.gradeName, { color: result.color }]}>
          {result.label}으로 삶을 마감했습니다
        </Text>
        <Text style={styles.totalScore}>종합 점수: {result.avg}점 / 100점</Text>
      </View>

      {/* 최종 스탯 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>━━ 최 종 스 탯 ━━</Text>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>💰 재산:</Text>
          <StatBar value={finalWealth} color="#FFD700" />
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>❤️ 체력:</Text>
          <StatBar value={finalHealth} color="#FF4444" />
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>😊 행복:</Text>
          <StatBar value={finalHappiness} color="#00FF41" />
        </View>
      </View>

      {/* 사주 요약 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>━━ 사 주 요 약 ━━</Text>
        <Text style={styles.infoText}>시작 계층: {wealthInfo.emoji} {wealthInfo.name}</Text>
        <Text style={styles.infoText}>일간(일주): {saju.dayMasterStem}({saju.dayMasterElem}) | 띠: {saju.zodiac}띠</Text>
        <Text style={styles.infoText}>재성({saju.wealthElem}): {saju.wealthStars}개</Text>
        <View style={styles.elemRow}>
          {Object.entries(ELEMENT_INFO).map(([elem, info]) => (
            <Text key={elem} style={[styles.elemChip, { color: info.color }]}>
              {info.name}{saju.elements[elem]}
            </Text>
          ))}
        </View>
      </View>

      {/* 사주 조언 */}
      <View style={styles.adviceSection}>
        <Text style={styles.sectionTitle}>━━ 사 주 의 결 론 ━━</Text>
        {advice.map((line, i) => (
          <Text key={i} style={styles.adviceText}>{line}</Text>
        ))}
      </View>

      {/* 위험 요소 */}
      {saju.risks.length > 0 && (
        <View style={styles.riskSection}>
          <Text style={styles.sectionTitle}>━━ 주 의 사 항 ━━</Text>
          {saju.risks.map((r, i) => (
            <Text key={i} style={styles.riskText}>{r}</Text>
          ))}
        </View>
      )}

      {/* 인생 하이라이트 */}
      {history.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>━━ 인 생 하 이 라 이 트 ━━</Text>
          {history.slice(-4).map((h, i) => (
            <View key={i} style={styles.historyItem}>
              <Text style={styles.historyAge}>[{h.age}세]</Text>
              <Text style={styles.historyChoice}>{h.choiceText}</Text>
              <Text style={styles.historyStory}>{h.story}</Text>
            </View>
          ))}
        </View>
      )}

      <Text style={styles.separator}>{'━'.repeat(30)}</Text>
      <Text style={styles.endText}>
        {'당신의 사주가 말해주는 진짜 당신!\n이 결과를 참고해 더 나은 미래를\n만들어 가세요 ♡'}
      </Text>

      <TouchableOpacity
        style={styles.restartBtn}
        onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Splash' }] })}
      >
        <Text style={styles.restartBtnText}>★ 처음부터 다시 ★</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        {'사주팔자 인생 시뮬레이션 v1.0\n※ 결과는 재미로만 봐주세요 ※'}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000010' },
  content: { alignItems: 'center', padding: 15, paddingBottom: 50 },

  border: { color: '#FF6600', fontFamily: 'monospace', fontSize: 13 },
  titleLine: { color: '#FFD700', fontFamily: 'monospace', fontSize: 13, fontWeight: 'bold' },

  gradeBox: {
    width: '100%', borderWidth: 2, padding: 20,
    alignItems: 'center', marginVertical: 15, backgroundColor: '#050520',
  },
  gradeEmoji: { fontSize: 55 },
  gradeLabel: { fontSize: 32, fontWeight: 'bold', fontFamily: 'monospace', marginTop: 8 },
  gradeName: { fontSize: 16, fontFamily: 'monospace', marginTop: 5 },
  totalScore: {
    color: '#FFFFFF', fontSize: 14, fontFamily: 'monospace', marginTop: 10,
  },

  section: {
    width: '100%', borderWidth: 1, borderColor: '#FF6600',
    padding: 12, marginVertical: 8, backgroundColor: '#050520',
  },
  sectionTitle: {
    color: '#FF6600', fontSize: 14, fontWeight: 'bold',
    fontFamily: 'monospace', textAlign: 'center', marginBottom: 10,
  },
  statRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  statLabel: { color: '#CCC', fontSize: 12, fontFamily: 'monospace', width: 72 },
  infoText: { color: '#CCC', fontSize: 13, fontFamily: 'monospace', marginVertical: 3 },
  elemRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  elemChip: { fontSize: 12, fontFamily: 'monospace', marginRight: 10, marginBottom: 3 },

  adviceSection: {
    width: '100%', borderWidth: 1, borderColor: '#00FF41',
    padding: 12, marginVertical: 8, backgroundColor: '#001500',
  },
  adviceText: {
    color: '#00FF41', fontSize: 13, fontFamily: 'monospace',
    marginVertical: 4, lineHeight: 20,
  },
  riskSection: {
    width: '100%', borderWidth: 1, borderColor: '#FF4500',
    padding: 12, marginVertical: 8, backgroundColor: '#100505',
  },
  riskText: { color: '#FF6600', fontSize: 13, fontFamily: 'monospace', marginVertical: 3 },

  historyItem: { borderBottomWidth: 1, borderColor: '#222', paddingVertical: 6, marginBottom: 4 },
  historyAge: { color: '#FF6600', fontSize: 12, fontFamily: 'monospace' },
  historyChoice: { color: '#FFD700', fontSize: 12, fontFamily: 'monospace', marginTop: 2 },
  historyStory: { color: '#888', fontSize: 12, fontFamily: 'monospace', marginTop: 2 },

  separator: { color: '#FF6600', fontSize: 12, fontFamily: 'monospace', marginVertical: 10 },
  endText: {
    color: '#AAAAAA', fontSize: 14, fontFamily: 'monospace',
    textAlign: 'center', lineHeight: 24, marginBottom: 10,
  },
  restartBtn: {
    backgroundColor: '#1A1A00', borderWidth: 2, borderColor: '#FFD700',
    paddingVertical: 15, paddingHorizontal: 40, marginVertical: 15,
  },
  restartBtnText: { color: '#FFD700', fontSize: 18, fontWeight: 'bold', fontFamily: 'monospace' },
  footer: {
    color: '#555', fontSize: 11, fontFamily: 'monospace',
    textAlign: 'center', marginTop: 5, lineHeight: 18,
  },
});
