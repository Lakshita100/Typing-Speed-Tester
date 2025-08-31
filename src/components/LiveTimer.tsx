import { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card.tsx';

interface LiveTimerProps {
  startTime: number | null;
  userInput: string;
  isActive: boolean;
}

export const LiveTimer = ({ startTime, userInput, isActive }: LiveTimerProps) => {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [liveWPM, setLiveWPM] = useState(0);

  useEffect(() => {
    if (!isActive || !startTime) {
      setElapsedTime(0);
      setLiveWPM(0);
      return;
    }

    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = (now - startTime) / 1000;
      setElapsedTime(elapsed);

      // Calculate live WPM (characters typed / 5) per minute
      if (elapsed > 0) {
        const minutes = elapsed / 60;
        const wmp = (userInput.length / 5) / minutes;
        setLiveWPM(isNaN(wmp) ? 0 : wmp);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [startTime, isActive, userInput.length]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    const milliseconds = Math.floor((seconds % 1) * 100);
    
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  };

  if (!isActive) return null;

  return (
    <div className="flex justify-center mb-6">
      <Card className="bg-card/80 border-border/50 backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="flex items-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-mono font-bold text-primary animate-fade-in">
                {formatTime(elapsedTime)}
              </div>
              <div className="text-sm text-muted-foreground">Time</div>
            </div>
            
            <div className="w-px h-8 bg-border"></div>
            
            <div className="text-center">
              <div className="text-2xl font-mono font-bold text-foreground animate-fade-in">
                {liveWPM.toFixed(0)}
              </div>
              <div className="text-sm text-muted-foreground">Live WPM</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

