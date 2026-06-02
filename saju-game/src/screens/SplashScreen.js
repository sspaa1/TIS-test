import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, StatusBar } from 'react-native';

export default function SplashScreen({ navigation }) {
  const blink = useRef(new Animated.Value(1)).current;
  const [starFrame, setStarFrame] = useState(0);

  const starFrames = [
    '★  ☆  ★  ☆  ★',
    '☆  ★  ☆  ★  ☆',
    '✦  ·  ✦  ·  ✦',
    '·  ✦  ·  ✦  ·',
  ];

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(blink, { toValue: 0, duration: 600, useNativeDriver: true }),
        Animated.timing(blink, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    ).start();

    const t = setInterval(() => setStarFrame(f => (f + 1) % starFrames.length), 500);
    return () => clearInterval(t);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <Text style={styles.border}>{'╔══════════════════════════════╗'}</Text>
      <Text style={styles.headerLine}>{'║  ◆◆ 운명을 알면 인생이 보인다 ◆◆  ║'}</Text>
      <Text style={styles.border}>{'╚══════════════════════════════╝'}</Text>

      <Text style={styles.stars}>{starFrames[starFrame]}</Text>

      <View style={styles.titleBox}>
        <Text style={styles.kanji}>四 柱 八 字</Text>
        <Text style={styles.title}>사주팔자</Text>
        <Text style={styles.titleSub}>◆ 인생 시뮬레이션 ◆</Text>
      </View>

      <Text style={styles.stars}>{starFrames[(starFrame + 2) % starFrames.length]}</Text>

      <Text style={styles.separator}>{'━'.repeat(30)}</Text>

      <TouchableOpacity onPress={() => navigation.navigate('Input')}>
        <Animated.Text style={[styles.startText, { opacity: blink }]}>
          ▶▶ 터치하여 시작 ◀◀
        </Animated.Text>
      </TouchableOpacity>

      <Text style={styles.separator}>{'━'.repeat(30)}</Text>

      <Text style={styles.desc}>
        {'생년월일시를 입력하면\n당신만의 인생이 펼쳐집니다!'}
      </Text>

      <Text style={styles.footer}>
        {'Ver 1.0  |  © 2024 사주팔자 게임\n※ 결과는 재미로만 봐주세요 ※'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000010',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },
  border: { color: '#FF6600', fontSize: 13, fontFamily: 'monospace' },
  headerLine: { color: '#00FF41', fontSize: 12, fontFamily: 'monospace' },
  stars: { color: '#FFD700', fontSize: 18, marginVertical: 10 },
  titleBox: {
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFD700',
    paddingVertical: 20,
    paddingHorizontal: 35,
    marginVertical: 15,
    backgroundColor: '#050520',
  },
  kanji: { color: '#FF6600', fontSize: 22, fontFamily: 'monospace', letterSpacing: 5 },
  title: { color: '#FFD700', fontSize: 44, fontWeight: 'bold', fontFamily: 'monospace' },
  titleSub: { color: '#FFD700', fontSize: 18, fontFamily: 'monospace', marginTop: 5 },
  separator: { color: '#FF6600', fontSize: 12, fontFamily: 'monospace', marginVertical: 8 },
  startText: {
    color: '#00FF41',
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    marginVertical: 10,
  },
  desc: {
    color: '#AAAAAA',
    fontSize: 14,
    fontFamily: 'monospace',
    textAlign: 'center',
    marginVertical: 10,
    lineHeight: 22,
  },
  footer: {
    color: '#555',
    fontSize: 11,
    fontFamily: 'monospace',
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 18,
  },
});
