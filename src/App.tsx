import { StatusBar } from 'expo-status-bar';
import { useEffect, useReducer, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { AnchorVisual } from './components/AnchorVisual';
import { Controls } from './components/Controls';
import { TimerDisplay } from './components/TimerDisplay';
import {
  BREAK_DURATION_SEC,
  FOCUS_DURATION_SEC,
  durationForMode,
  formatTime,
  type PomodoroMode,
  type TimerStatus,
} from './utils/time';

type State = {
  mode: PomodoroMode;
  status: TimerStatus;
  remainingSec: number;
  focusDurationSec: number;
  breakDurationSec: number;
};

type Action =
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'RESET' }
  | { type: 'TICK' }
  | { type: 'SKIP_PHASE' };

function afterSessionComplete(s: State): State {
  const nextMode: PomodoroMode = s.mode === 'focus' ? 'break' : 'focus';
  const remainingSec = durationForMode(
    nextMode,
    s.focusDurationSec,
    s.breakDurationSec
  );
  return {
    ...s,
    mode: nextMode,
    status: 'idle',
    remainingSec,
  };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'START': {
      if (state.status !== 'idle') return state;
      return { ...state, status: 'running' };
    }
    case 'PAUSE': {
      if (state.status !== 'running') return state;
      return { ...state, status: 'paused' };
    }
    case 'RESUME': {
      if (state.status !== 'paused') return state;
      return { ...state, status: 'running' };
    }
    case 'RESET': {
      const remainingSec = durationForMode(
        state.mode,
        state.focusDurationSec,
        state.breakDurationSec
      );
      return { ...state, status: 'idle', remainingSec };
    }
    case 'TICK': {
      if (state.status !== 'running') return state;
      if (state.remainingSec <= 0) return state;
      const next = state.remainingSec - 1;
      if (next === 0) return afterSessionComplete(state);
      return { ...state, remainingSec: next };
    }
    case 'SKIP_PHASE': {
      return afterSessionComplete(state);
    }
    default:
      return state;
  }
}

const initialState: State = {
  mode: 'focus',
  status: 'idle',
  remainingSec: FOCUS_DURATION_SEC,
  focusDurationSec: FOCUS_DURATION_SEC,
  breakDurationSec: BREAK_DURATION_SEC,
};

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (state.status !== 'running') return;
    const id = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(id);
  }, [state.status]);

  const onPrimary = useCallback(() => {
    if (state.status === 'idle') dispatch({ type: 'START' });
    else if (state.status === 'running') dispatch({ type: 'PAUSE' });
    else dispatch({ type: 'RESUME' });
  }, [state.status]);

  const formattedTime = formatTime(state.remainingSec);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.container}>
          <AnchorVisual
            mode={state.mode}
            remainingSec={state.remainingSec}
            focusDurationSec={state.focusDurationSec}
            breakDurationSec={state.breakDurationSec}
          />
          <TimerDisplay mode={state.mode} formattedTime={formattedTime} />
          <Controls
            status={state.status}
            onPrimary={onPrimary}
            onReset={() => dispatch({ type: 'RESET' })}
            onSkipPhase={() => dispatch({ type: 'SKIP_PHASE' })}
          />
          <StatusBar style="auto" />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 28,
  },
});
