import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { TimerStatus } from '../utils/time';

type Props = {
  status: TimerStatus;
  onPrimary: () => void;
  onReset: () => void;
  onSkipPhase: () => void;
};

function primaryLabel(status: TimerStatus): string {
  switch (status) {
    case 'idle':
      return 'Start';
    case 'running':
      return 'Pause';
    case 'paused':
      return 'Resume';
  }
}

export function Controls({ status, onPrimary, onReset, onSkipPhase }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        style={({ pressed }) => [styles.btn, styles.btnPrimary, pressed && styles.pressed]}
        onPress={onPrimary}
        accessibilityRole="button"
        accessibilityLabel={primaryLabel(status)}
      >
        <Text style={styles.btnPrimaryText}>{primaryLabel(status)}</Text>
      </Pressable>
      <View style={styles.secondaryRow}>
        <Pressable
          style={({ pressed }) => [styles.btn, styles.btnGhost, pressed && styles.pressed]}
          onPress={onReset}
          accessibilityRole="button"
          accessibilityLabel="Reset timer"
        >
          <Text style={styles.btnGhostText}>Reset</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.btn, styles.btnGhost, pressed && styles.pressed]}
          onPress={onSkipPhase}
          accessibilityRole="button"
          accessibilityLabel="Skip to next phase"
        >
          <Text style={styles.btnGhostText}>Skip</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    maxWidth: 320,
    gap: 16,
    alignItems: 'stretch',
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
  },
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimary: {
    backgroundColor: '#0f172a',
  },
  btnPrimaryText: {
    color: '#f8fafc',
    fontSize: 17,
    fontWeight: '600',
  },
  btnGhost: {
    backgroundColor: '#f1f5f9',
    flex: 1,
  },
  btnGhostText: {
    color: '#334155',
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.85,
  },
});
