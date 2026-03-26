'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mic, MicOff, Activity, Moon } from 'lucide-react';
import { SoundClass, getSoundColor } from '@/lib/demo-data';

interface SoundEvent {
  type: SoundClass;
  timestamp: string;
  duration: string;
}

function classifyAudio(freqData: Uint8Array, rms: number): SoundClass {
  if (rms < 15) return 'silence';
  const midFreq = Array.from(freqData.slice(10, 80));
  const midEnergy = midFreq.reduce((a, b) => a + b, 0) / 70;
  const mean = midEnergy;
  const variance = midFreq.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / midFreq.length;

  if (rms > 75 && midEnergy > 100 && variance > 350) return 'crying';
  if (rms > 50 && variance > 180) return 'fussing';
  if (rms > 60 && variance < 150) return 'coughing';
  return 'silence';
}

function getRMS(buffer: Float32Array): number {
  const sum = buffer.reduce((acc, v) => acc + v * v, 0);
  return Math.sqrt(sum / buffer.length) * 300;
}

export function SleepMonitor() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentSound, setCurrentSound] = useState<SoundClass>('silence');
  const [events, setEvents] = useState<SoundEvent[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [permError, setPermError] = useState(false);
  const [level, setLevel] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<Date | null>(null);
  const lastSoundRef = useRef<SoundClass>('silence');
  const eventStartRef = useRef<Date | null>(null);

  const stopMonitoring = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
    if (audioCtxRef.current) audioCtxRef.current.close();
    setIsRunning(false);
    setCurrentSound('silence');
    setLevel(0);
  }, []);

  const startMonitoring = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      analyserRef.current = analyser;

      startTimeRef.current = new Date();
      timerRef.current = setInterval(() => {
        setElapsed((e) => e + 1);
      }, 1000);

      const freqData = new Uint8Array(analyser.frequencyBinCount);
      const timeData = new Float32Array(analyser.fftSize);

      function tick() {
        analyser.getByteFrequencyData(freqData);
        analyser.getFloatTimeDomainData(timeData);
        const rms = getRMS(timeData);
        const sound = classifyAudio(freqData, rms);
        setLevel(Math.min(rms / 100, 1));
        setCurrentSound(sound);

        if (sound !== lastSoundRef.current) {
          if (lastSoundRef.current !== 'silence' && eventStartRef.current) {
            const dur = Math.round((Date.now() - eventStartRef.current.getTime()) / 1000);
            const durStr = dur >= 60 ? `${Math.floor(dur / 60)}m ${dur % 60}s` : `${dur}s`;
            const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            setEvents((prev) => [
              { type: lastSoundRef.current, timestamp: ts, duration: durStr },
              ...prev.slice(0, 9),
            ]);
          }
          if (sound !== 'silence') {
            eventStartRef.current = new Date();
          }
          lastSoundRef.current = sound;
        }

        rafRef.current = requestAnimationFrame(tick);
      }
      tick();
      setIsRunning(true);
      setPermError(false);
    } catch {
      setPermError(true);
    }
  }, []);

  useEffect(() => () => stopMonitoring(), [stopMonitoring]);

  const fmt = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return h > 0
      ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
      : `${m}:${String(sec).padStart(2, '0')}`;
  };

  const soundLabels: Record<SoundClass, string> = {
    silence: 'SILENCE',
    fussing: 'FUSSING',
    crying: 'CRYING',
    coughing: 'COUGHING',
  };

  return (
    <Card className="bg-[#1A1A2E] border border-[#2a2a40] rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-[#94a3b8]">Live Monitor</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Status display */}
        <div className="flex flex-col items-center gap-4 py-6">
          <div
            className="relative w-20 h-20 rounded-full flex items-center justify-center border-2 transition-all duration-300"
            style={{
              borderColor: isRunning ? getSoundColor(currentSound) : '#2a2a40',
              backgroundColor: isRunning ? getSoundColor(currentSound) + '15' : '#1A1A2E',
              boxShadow: isRunning ? `0 0 24px ${getSoundColor(currentSound)}30` : 'none',
            }}
          >
            {isRunning ? (
              <Activity className="w-8 h-8" style={{ color: getSoundColor(currentSound) }} />
            ) : (
              <Moon className="w-8 h-8 text-[#64748b]" />
            )}
            {isRunning && (
              <div
                className="absolute inset-0 rounded-full animate-ping opacity-20"
                style={{ backgroundColor: getSoundColor(currentSound) }}
              />
            )}
          </div>

          {isRunning && (
            <Badge
              className="text-base font-bold px-4 py-1.5 rounded-full uppercase tracking-widest"
              style={{
                backgroundColor: getSoundColor(currentSound) + '20',
                color: getSoundColor(currentSound),
                border: `1px solid ${getSoundColor(currentSound)}40`,
              }}
            >
              {soundLabels[currentSound]}
            </Badge>
          )}

          {!isRunning && !permError && (
            <p className="text-[#64748b] text-sm text-center">
              Your baby&apos;s night is quiet — for now 👶<br />
              <span className="text-xs">Tap Start to begin monitoring</span>
            </p>
          )}

          {permError && (
            <p className="text-red-400 text-sm text-center">
              Microphone access denied. Please allow mic permissions and try again.
            </p>
          )}
        </div>

        {/* Level bar */}
        {isRunning && (
          <div className="space-y-1">
            <div className="h-1.5 bg-[#2a2a40] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-100"
                style={{ width: `${level * 100}%`, backgroundColor: getSoundColor(currentSound) }}
              />
            </div>
            <div className="flex justify-between text-xs text-[#64748b]">
              <span>Sound level</span>
              <span>{fmt(elapsed)}</span>
            </div>
          </div>
        )}

        {/* Start/stop */}
        <Button
          onClick={isRunning ? stopMonitoring : startMonitoring}
          className={`w-full py-5 text-base font-semibold rounded-xl transition-all duration-200 ${
            isRunning
              ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20'
              : 'bg-[#6366F1] hover:bg-[#5457E5] text-white shadow-lg shadow-[#6366F1]/20'
          }`}
        >
          {isRunning ? (
            <><MicOff className="w-5 h-5 mr-2" />Stop Monitoring</>
          ) : (
            <><Mic className="w-5 h-5 mr-2" />Start Monitoring</>
          )}
        </Button>

        {/* Events log */}
        {events.length > 0 && (
          <div>
            <p className="text-xs font-medium text-[#64748b] uppercase tracking-widest mb-2">Events This Session</p>
            <div className="space-y-1.5 max-h-40 overflow-y-auto">
              {events.map((evt, i) => (
                <div key={i} className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg bg-[#0F0F14]">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getSoundColor(evt.type) }} />
                    <span className="capitalize text-white">{evt.type}</span>
                    <span className="text-[#64748b]">{evt.timestamp}</span>
                  </div>
                  <span className="text-[#94a3b8]">{evt.duration}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {events.length === 0 && isRunning && (
          <p className="text-xs text-center text-[#64748b]">No events detected yet — all quiet 💚</p>
        )}
      </CardContent>
    </Card>
  );
}
