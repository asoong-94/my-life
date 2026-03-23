import { StyleSheet, Text, View } from 'react-native';

import type { PomodoroMode } from '../utils/time';

type Props = {
  mode: PomodoroMode;
  formattedTime: string;
};

const MODE_LABEL: Record<PomodoroMode, string> = {
  focus: 'Focus',
  break: 'Break',
};

export function TimerDisplay({ mode, formattedTime }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{MODE_LABEL[mode]}</Text>
      <Text style={styles.time} accessibilityLabel={`${MODE_LABEL[mode]}, ${formattedTime} remaining`}>
        {formattedTime}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: '#334155',
    textTransform: 'uppercase',
  },
  time: {
    fontSize: 56,
    fontWeight: '300',
    fontVariant: ['tabular-nums'],
    color: '#0f172a',
  },
});
