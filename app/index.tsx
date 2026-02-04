import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Animated,
  Easing,
  Platform,
} from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';
import { ChevronLeft } from 'lucide-react-native';

const COLORS = {
  brand: '#BCFB6C',
  bg: '#0F1111',
  s1: '#1A1C1B',
  s2: '#2F2F2F',
  stroke: '#272B2A',
  t1: '#FFFFFF',
  t2: '#E5E5E5',
  t3: '#8E9893',
};

const SP = 4; // 4‑point spacing

export function formatIndian(number: string): string {
  const n = number.replace(/\D/g, '');
  return n.length > 5 ? `${n.slice(0, 5)} ${n.slice(5, 10)}` : n;
}

console.assert(formatIndian('') === '', 'formatIndian empty');
console.assert(formatIndian('9') === '9', 'formatIndian 1 digit');
console.assert(formatIndian('98765') === '98765', 'formatIndian first 5');
console.assert(formatIndian('9876543210') === '98765 43210', 'formatIndian 10 digits');
console.assert(formatIndian('98 765-43210') === '98765 43210', 'formatIndian cleans non-digits');

export default function EnergeticPhoneVerificationRN() {
  const [digits, setDigits] = useState('');
  const [sent, setSent] = useState(false);
  const [timer, setTimer] = useState(0);
  const typingBorder = useRef(new Animated.Value(0)).current;
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(shimmer, {
        toValue: 1,
        duration: 2200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [shimmer]);

  useEffect(() => {
    if (timer <= 0) return;
    const id = setInterval(() => setTimer((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [timer]);

  const onChange = (text: string) => {
    const d = text.replace(/\D/g, '').slice(0, 10);
    setDigits(d);
    Animated.sequence([
      Animated.timing(typingBorder, { toValue: 1, duration: 120, useNativeDriver: false }),
      Animated.timing(typingBorder, { toValue: 0, duration: 600, useNativeDriver: false }),
    ]).start();
  };

  const formatted = useMemo(() => formatIndian(digits), [digits]);
  const valid = digits.length === 10;
  const borderColor = typingBorder.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.stroke, COLORS.brand],
  });
  const shimmerTranslate = shimmer.interpolate({ inputRange: [0, 1], outputRange: [-200, 200] });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <View style={styles.shell}>
        <View style={[StyleSheet.absoluteFillObject, { pointerEvents: 'none' }]}>
          <View style={[styles.aura, { top: 28 * SP, left: 0 }]} />
          <View style={[styles.aura, { bottom: 24 * SP, right: 0 }]} />
        </View>
        <View style={styles.statusRow}>
          <Text style={styles.statusText}>9:41</Text>
          <View style={styles.iconRow}>
            <View style={styles.iconRow}>
              <View style={styles.bar} />
              <View style={[styles.bar, styles.barSpace]} />
              <View style={[styles.bar, styles.barSpace, { height: 8 }]} />
              <View style={[styles.bar, styles.barSpace, { height: 10 }]} />
            </View>
            <View style={{ width: 10, height: 8, borderWidth: 1, borderColor: COLORS.t2, marginLeft: 6 }} />
          </View>
        </View>
        <View style={styles.navRow}>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Go back to home" style={styles.backBtn}>
            <ChevronLeft color={COLORS.brand} size={18} />
          </TouchableOpacity>
        </View>
        <View style={styles.content}>
          <MaskedView maskElement={<Text style={styles.headline}>READY TO CRUSH IT?</Text>}>
            <Animated.View style={{ transform: [{ translateX: shimmerTranslate }] }}>
              <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={[COLORS.brand, '#EAFF55', COLORS.brand]} style={{ width: 400, height: 40 }} />
            </Animated.View>
          </MaskedView>
          <View style={[styles.divider, { marginTop: 2 * SP }]} />
          <Text style={styles.subhead}>
            Drop your digits and let's get this journey started!
            <Text style={styles.subheadAccent}> Your next level awaits.</Text>
          </Text>
          <Text style={styles.inputLabel}>YOUR NUMBER</Text>
          <View style={styles.row}>
            <View style={styles.codeChip}>
              <Text style={styles.flag} accessibilityElementsHidden>🇮🇳</Text>
              <Text style={styles.code}>+91</Text>
            </View>
            <Animated.View style={[styles.inputWrap, { borderColor }]}>
              <TextInput
                value={formatted}
                onChangeText={onChange}
                placeholder="00000 00000"
                placeholderTextColor={COLORS.t3}
                keyboardType={Platform.select({ ios: 'number-pad', android: 'numeric' })}
                maxLength={12}
                style={styles.input}
              />
              {digits.length > 0 && <View style={styles.typingDot} />}
            </Animated.View>
          </View>
          <Text style={styles.motivation}>💪 <Text style={styles.motivationAccent}>No limits.</Text> Just results.</Text>
          <TouchableOpacity activeOpacity={0.9} disabled={!valid} onPress={() => { if (valid) { setSent(true); setTimer(30); } }} style={[styles.cta, !valid ? styles.ctaDisabled : null]}>
            <Text style={[styles.ctaText, !valid ? styles.ctaTextDisabled : null]}>
              {valid ? 'SEND THE CODE 🚀' : 'ENTER YOUR NUMBER'}
            </Text>
          </TouchableOpacity>
          <View style={{ marginTop: 3 * SP, alignItems: 'center' }}>
            {sent ? (
              timer > 0 ? (
                <Text style={styles.resendDisabled}>Resend OTP in {timer}s</Text>
              ) : (
                <TouchableOpacity onPress={() => setTimer(30)}>
                  <Text style={styles.resend}>Resend OTP</Text>
                </TouchableOpacity>
              )
            ) : (
              <Text style={styles.resendDisabled}>Resend OTP available after you request a code</Text>
            )}
          </View>
          <Text style={styles.legal}>
            By continuing, you're ready to accept our{'\n'}
            <Text style={styles.link}>Terms</Text> & <Text style={styles.link}>Privacy Policy</Text>
          </Text>
        </View>
        <View style={styles.homeIndicator} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center' },
  shell: {
    width: 390,
    height: 844,
    backgroundColor: COLORS.bg,
    borderRadius: 36,
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)',
    elevation: 12,
  },
  aura: { position: 'absolute', width: 320, height: 320, backgroundColor: '#BCFB6C20', borderRadius: 9999, pointerEvents: 'none' },
  statusRow: { position: 'absolute', top: 0, left: 0, right: 0, height: 24, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statusText: { color: COLORS.t2, fontSize: 11, fontFamily: 'Poppins' },
  iconRow: { flexDirection: 'row', alignItems: 'center' },
  bar: { width: 3, height: 4, backgroundColor: COLORS.t2, borderRadius: 2 },
  barSpace: { marginLeft: 2 },
  navRow: { position: 'absolute', top: 32, left: 0, right: 0, height: 48, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center' },
  backBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#121514', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#202624' },
  content: { position: 'absolute', left: 0, right: 0, top: 84, bottom: 96, paddingHorizontal: 20, justifyContent: 'center' },
  headline: { fontFamily: 'Antonio', fontWeight: '800', fontSize: 28, letterSpacing: 0.5, textTransform: 'uppercase' },
  divider: { width: 64, height: 4, backgroundColor: COLORS.brand, borderRadius: 2 },
  subhead: { marginTop: 4 * SP, color: COLORS.t2, fontSize: 15, lineHeight: 22, fontFamily: 'Poppins' },
  subheadAccent: { color: COLORS.brand, fontWeight: '600' },
  inputLabel: { marginTop: 10 * SP, color: COLORS.brand, fontSize: 12, fontFamily: 'Poppins', fontWeight: '700', letterSpacing: 1.2 },
  row: { marginTop: 3 * SP, flexDirection: 'row' },
  codeChip: { height: 48, paddingHorizontal: 12, borderTopLeftRadius: 16, borderBottomLeftRadius: 16, backgroundColor: COLORS.s1, borderWidth: 1, borderColor: COLORS.stroke, borderRightWidth: 0, flexDirection: 'row', alignItems: 'center' },
  flag: { fontSize: 20 },
  code: { color: COLORS.t1, fontFamily: 'Poppins', fontWeight: '600', fontSize: 16, marginLeft: 12 },
  inputWrap: { flex: 1, height: 48, borderTopRightRadius: 16, borderBottomRightRadius: 16, backgroundColor: COLORS.s1, borderWidth: 1, borderLeftWidth: 0, paddingHorizontal: 12, justifyContent: 'center' },
  input: { color: COLORS.t1, fontFamily: 'Poppins', fontSize: 16 },
  typingDot: { position: 'absolute', right: 12, width: 6, height: 6, backgroundColor: COLORS.brand, borderRadius: 3 },
  motivation: { marginTop: 6 * SP, textAlign: 'center', color: '#C9D0CA', fontSize: 12, lineHeight: 18, fontFamily: 'Poppins' },
  motivationAccent: { color: COLORS.brand, fontWeight: '600' },
  cta: { marginTop: 6 * SP, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.brand, boxShadow: '0px 8px 12px rgba(188, 251, 108, 0.25)', elevation: 6 },
  ctaDisabled: { backgroundColor: COLORS.s2, borderWidth: 1, borderColor: COLORS.stroke },
  ctaText: { color: COLORS.bg, fontFamily: 'Poppins', fontWeight: '800', fontSize: 16 },
  ctaTextDisabled: { color: COLORS.t3 },
  resend: { color: COLORS.brand, fontFamily: 'Poppins', fontWeight: '600', textDecorationLine: 'underline' },
  resendDisabled: { color: COLORS.t3, fontFamily: 'Poppins', fontSize: 12 },
  legal: { marginTop: 4 * SP, textAlign: 'center', color: COLORS.t3, fontSize: 12, lineHeight: 18, fontFamily: 'Poppins' },
  homeIndicator: { position: 'absolute', bottom: 8, alignSelf: 'center', width: 144, height: 4, backgroundColor: COLORS.s2, borderRadius: 2 },
});