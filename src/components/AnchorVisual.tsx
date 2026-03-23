import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';

import type { PomodoroMode } from '../utils/time';
import { durationForMode } from '../utils/time';

type Props = {
  mode: PomodoroMode;
  remainingSec: number;
  focusDurationSec: number;
  breakDurationSec: number;
};

const SIZE = 220;
const STROKE = 10;
const R = (SIZE - STROKE) / 2;
const CX = SIZE / 2;
const CY = SIZE / 2;
const CIRC = 2 * Math.PI * R;

export function AnchorVisual({
  mode,
  remainingSec,
  focusDurationSec,
  breakDurationSec,
}: Props) {
  const total = durationForMode(mode, focusDurationSec, breakDurationSec);
  const ratio = total > 0 ? remainingSec / total : 0;
  const dashOffset = CIRC * (1 - ratio);

  const track = mode === 'focus' ? '#e2e8f0' : '#dbeafe';
  const accent = mode === 'focus' ? '#0f172a' : '#2563eb';

  return (
    <View style={styles.wrap} accessibilityLabel="Session progress ring">
      <Svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <Circle
          cx={CX}
          cy={CY}
          r={R}
          stroke={track}
          strokeWidth={STROKE}
          fill="none"
        />
        <G transform={`rotate(-90 ${CX} ${CY})`}>
          <Circle
            cx={CX}
            cy={CY}
            r={R}
            stroke={accent}
            strokeWidth={STROKE}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${CIRC} ${CIRC}`}
            strokeDashoffset={dashOffset}
          />
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
