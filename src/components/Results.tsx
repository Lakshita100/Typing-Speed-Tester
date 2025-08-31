import { Button } from './ui/button.tsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.tsx';
import { Badge } from './ui/badge.tsx';

interface TestResults {
  timeTaken: number;
  rawWPM: number;
  netWPM: number;
  accuracy: number;
  correctWords: number;
  totalWords: number;
  totalCharacters: number;
}

interface ResultsProps {
  results: TestResults;
  onRestart: () => void;
  onNewTest: () => void;
}

export const Results = ({ results, onRestart, onNewTest }: ResultsProps) => {
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    const milliseconds = Math.floor((seconds % 1) * 100);
    
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  };

  const getWPMRating = (wpm: number) => {
    if (wpm >= 70) return { rating: 'Excellent', color: 'bg-green-500' };
    if (wpm >= 50) return { rating: 'Good', color: 'bg-blue-500' };
    if (wpm >= 30) return { rating: 'Average', color: 'bg-yellow-500' };
    return { rating: 'Needs Practice', color: 'bg-red-500' };
  };

  const getAccuracyRating = (accuracy: number) => {
    if (accuracy >= 95) return { rating: 'Excellent', color: 'bg-green-500' };
    if (accuracy >= 85) return { rating: 'Good', color: 'bg-blue-500' };
    if (accuracy >= 75) return { rating: 'Fair', color: 'bg-yellow-500' };
    return { rating: 'Needs Practice', color: 'bg-red-500' };
  };

  const wpmRating = getWPMRating(results.netWPM);
  const accuracyRating = getAccuracyRating(results.accuracy);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2 text-primary">Test Complete!</h2>
        <p className="text-muted-foreground">Here are your results:</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="text-center bg-card/50 border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Time Taken</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{formatTime(results.timeTaken)}</div>
          </CardContent>
        </Card>

        <Card className="text-center bg-card/50 border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Raw WPM</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{results.rawWPM}</div>
            <p className="text-xs text-muted-foreground mt-1">Characters ÷ 5</p>
          </CardContent>
        </Card>

        <Card className="text-center bg-card/50 border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Net WPM</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{results.netWPM}</div>
            <Badge className={`${wpmRating.color} text-white mt-2`}>
              {wpmRating.rating}
            </Badge>
          </CardContent>
        </Card>

        <Card className="text-center bg-card/50 border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-correct">{results.accuracy}%</div>
            <Badge className={`${accuracyRating.color} text-white mt-2`}>
              {accuracyRating.rating}
            </Badge>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card/30 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>📊</span>
            Detailed Statistics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Correct Words:</span>
            <span className="font-semibold">{results.correctWords} / {results.totalWords}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Characters Typed:</span>
            <span className="font-semibold">{results.totalCharacters}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Characters per Minute:</span>
            <span className="font-semibold">{Math.round(results.totalCharacters / (results.timeTaken / 60))}</span>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4 justify-center">
        <Button 
          onClick={onRestart}
          size="lg"
          className="px-8"
        >
          Try Same Text Again
        </Button>
        <Button 
          onClick={onNewTest}
          variant="outline"
          size="lg"
          className="px-8"
        >
          Start New Test
        </Button>
      </div>
    </div>
  );
};
