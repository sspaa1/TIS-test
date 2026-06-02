import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, StatusBar, Alert,
} from 'react-native';

const HOUR_NAMES = [
  '자시(0)', '축시(1)', '축시(2)', '인시(3)', '인시(4)', '묘시(5)',
  '묘시(6)', '진시(7)', '진시(8)', '사시(9)', '사시(10)', '오시(11)',
  '오시(12)', '미시(13)', '미시(14)', '신시(15)', '신시(16)', '유시(17)',
  '유시(18)', '술시(19)', '술시(20)', '해시(21)', '해시(22)', '자시(23)',
];

function Picker({ label, value, min, max, step = 1, onChange, width = 70 }) {
  return (
    <View style={pickerStyles.row}>
      <Text style={pickerStyles.label}>{label}</Text>
      <TouchableOpacity
        style={pickerStyles.btn}
        onPress={() => onChange(value - step < min ? min : value - step)}
      >
        <Text style={pickerStyles.arrow}>◀</Text>
      </TouchableOpacity>
      <View style={[pickerStyles.valueBox, { width }]}>
        <Text style={pickerStyles.value}>{String(value).padStart(label === '년도' ? 4 : 2, '0')}</Text>
      </View>
      <TouchableOpacity
        style={pickerStyles.btn}
        onPress={() => onChange(value + step > max ? max : value + step)}
      >
        <Text style={pickerStyles.arrow}>▶</Text>
      </TouchableOpacity>
    </View>
  );
}

const pickerStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', marginVertical: 6 },
  label: { color: '#FFD700', fontSize: 14, fontFamily: 'monospace', width: 55 },
  btn: { backgroundColor: '#111133', padding: 10, marginHorizontal: 5, borderWidth: 1, borderColor: '#FF6600' },
  arrow: { color: '#00FF41', fontSize: 14, fontWeight: 'bold' },
  valueBox: { backgroundColor: '#050520', borderWidth: 1, borderColor: '#FF6600', alignItems: 'center', padding: 8 },
  value: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', fontFamily: 'monospace' },
});

export default function InputScreen({ navigation }) {
  const [name, setName] = useState('');
  const [year, setYear] = useState(1990);
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(15);
  const [hour, setHour] = useState(12);

  const handleStart = () => {
    if (!name.trim()) {
      Alert.alert('이름 없음!', '캐릭터 이름을 입력해주세요.');
      return;
    }
    navigation.navigate('Saju', { name: name.trim(), year, month, day, hour });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar hidden />

      <Text style={styles.border}>{'╔' + '═'.repeat(28) + '╗'}</Text>
      <Text style={styles.titleLine}>{'║' + '    사주팔자 정보 입력    '.padEnd(28) + '║'}</Text>
      <Text style={styles.border}>{'╚' + '═'.repeat(28) + '╝'}</Text>

      <Text style={styles.guide}>
        {'★ 정확한 생년월일시를 입력하세요 ★\n생시를 모르면 낮 12시로 설정하세요'}
      </Text>

      {/* 이름 입력 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>▶ 이름 (캐릭터명)</Text>
        <TextInput
          style={styles.textInput}
          value={name}
          onChangeText={setName}
          placeholder="이름 입력..."
          placeholderTextColor="#444"
          maxLength={8}
        />
      </View>

      {/* 생년월일시 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>▶ 생년월일시</Text>
        <Picker label="년도" value={year} min={1920} max={2005} onChange={setYear} width={80} />
        <Picker label="  월 " value={month} min={1} max={12} onChange={setMonth} />
        <Picker label="  일 " value={day} min={1} max={31} onChange={setDay} />
        <Picker label="  시 " value={hour} min={0} max={23} onChange={setHour} />
        <View style={styles.hourInfoBox}>
          <Text style={styles.hourInfo}>현재 시각: {hour}시 = {HOUR_NAMES[hour]}</Text>
        </View>
      </View>

      {/* 안내 */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>{'◆ 사주팔자란?\n생년(年) 월(月) 일(日) 시(時)의\n4개 기둥, 8개 글자로\n운명을 읽는 동양 철학입니다.'}</Text>
      </View>

      <TouchableOpacity style={styles.startBtn} onPress={handleStart}>
        <Text style={styles.startBtnText}>★ 사주 분석 시작 ★</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backBtn}>◀ 뒤로</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000010' },
  content: { alignItems: 'center', padding: 20, paddingBottom: 50 },
  border: { color: '#FF6600', fontFamily: 'monospace', fontSize: 14 },
  titleLine: { color: '#FFD700', fontFamily: 'monospace', fontSize: 14, fontWeight: 'bold' },
  guide: {
    color: '#00FF41', fontSize: 13, textAlign: 'center',
    marginVertical: 15, fontFamily: 'monospace', lineHeight: 20,
  },
  section: {
    width: '100%', borderWidth: 1, borderColor: '#FF6600',
    padding: 15, marginVertical: 8, backgroundColor: '#050520',
  },
  sectionTitle: {
    color: '#FFD700', fontSize: 15, fontWeight: 'bold',
    fontFamily: 'monospace', marginBottom: 12,
  },
  textInput: {
    backgroundColor: '#0A0A30', color: '#FFFFFF', fontSize: 20,
    padding: 12, borderWidth: 1, borderColor: '#FF6600', fontFamily: 'monospace',
  },
  hourInfoBox: {
    borderWidth: 1, borderColor: '#333', backgroundColor: '#0A0A30',
    padding: 8, marginTop: 8, alignItems: 'center',
  },
  hourInfo: { color: '#888', fontSize: 12, fontFamily: 'monospace' },
  infoBox: {
    width: '100%', borderWidth: 1, borderColor: '#333355',
    padding: 12, marginVertical: 8, backgroundColor: '#050520',
  },
  infoText: { color: '#6677AA', fontSize: 13, fontFamily: 'monospace', lineHeight: 22 },
  startBtn: {
    backgroundColor: '#1A1A00', borderWidth: 2, borderColor: '#FFD700',
    paddingVertical: 15, paddingHorizontal: 40, marginVertical: 20,
  },
  startBtnText: { color: '#FFD700', fontSize: 18, fontWeight: 'bold', fontFamily: 'monospace' },
  backBtn: { color: '#666', fontSize: 13, fontFamily: 'monospace' },
});
