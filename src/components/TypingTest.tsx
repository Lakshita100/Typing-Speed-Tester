import { useState, useRef, useCallback } from 'react';
import { Button } from './ui/button.tsx';
import { Card, CardContent } from './ui/card.tsx';
import { TextDisplay } from './TextDisplay.tsx';
import { Results } from './Results.tsx';
import { LiveTimer } from './LiveTimer.tsx';

const TEST_PASSAGES = [
  "The quick brown fox jumps over the lazy dog.",
  "Java is a high-level, class-based, object-oriented programming language.",
  "Practice makes perfect, and consistent effort leads to great results.",
  "The early bird catches the worm, but the second mouse gets the cheese.",
  "Programming is thinking, not typing. Take your time to plan your code.",
  "Console applications are excellent for learning fundamental programming concepts."
];

interface TestResults {
  timeTaken: number;
  rawWPM: number;
  netWPM: number;
  accuracy: number;
  correctWords: number;
  totalWords: number;
  totalCharacters: number;
}

type TestState = 'waiting' | 'ready' | 'typing' | 'finished';

export const TypingTest = () => {
  const [testState, setTestState] = useState<TestState>('waiting');
  const [currentPassage, setCurrentPassage] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [results, setResults] = useState<TestResults | null>(null);
  
  const inputRef = useRef<HTMLInputElement>(null);

  const selectRandomPassage = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * TEST_PASSAGES.length);
    return TEST_PASSAGES[randomIndex];
  }, []);

  const startTest = useCallback(() => {
    const passage = selectRandomPassage();
    setCurrentPassage(passage);
    setUserInput('');
    setStartTime(null);
    setResults(null);
    setTestState('ready');
    
    // Focus the input after a brief delay to ensure it's rendered
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, [selectRandomPassage]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUserInput(value);

    // Start the timer on first character
    if (value.length === 1 && testState === 'ready') {
      setStartTime(Date.now());
      setTestState('typing');
    }

    // Check if test is complete
    if (value.length === currentPassage.length) {
      finishTest(value);
    }
  }, [testState, currentPassage.length]);

  const finishTest = useCallback((finalInput: string) => {
    if (!startTime) return;

    const endTime = Date.now();
    const timeTakenMillis = endTime - startTime;
    const timeTakenSeconds = timeTakenMillis / 1000;
    const timeTakenMinutes = timeTakenSeconds / 60;

    // Calculate raw WPM (characters / 5 / minutes)
    const totalCharacters = finalInput.length;
    const rawWPM = (totalCharacters / 5) / timeTakenMinutes;

    // Calculate accuracy and net WPM
    const originalWords = currentPassage.split(/\s+/);
    const typedWords = finalInput.split(/\s+/);
    
    let correctWords = 0;
    const minLength = Math.min(originalWords.length, typedWords.length);
    
    for (let i = 0; i < minLength; i++) {
      if (originalWords[i] === typedWords[i]) {
        correctWords++;
      }
    }

    const accuracy = (correctWords / originalWords.length) * 100;
    const netWPM = correctWords / timeTakenMinutes;

    const testResults: TestResults = {
      timeTaken: timeTakenSeconds,
      rawWPM: Math.round(rawWPM * 100) / 100,
      netWPM: Math.round(netWPM * 100) / 100,
      accuracy: Math.round(accuracy * 100) / 100,
      correctWords,
      totalWords: originalWords.length,
      totalCharacters
    };

    setResults(testResults);
    setTestState('finished');
  }, [startTime, currentPassage]);

  const resetTest = useCallback(() => {
    setTestState('waiting');
    setCurrentPassage('');
    setUserInput('');
    setStartTime(null);
    setResults(null);
  }, []);

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl glass-effect">
        <CardContent className="p-8">
          {testState === 'waiting' && (
            <div className="text-center space-y-6">
              <div>
                <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Typing Speed Test
                </h1>
                <p className="text-muted-foreground text-lg">
                  Test your typing speed and accuracy with our interactive typing test
                </p>
              </div>
              
              <Button 
                onClick={startTest}
                size="lg"
                className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
              >
                Start Typing Test
              </Button>
            </div>
          )}

          {(testState === 'ready' || testState === 'typing') && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-2">Type the following text:</h2>
                <p className="text-muted-foreground">
                  Type as fast and accurately as you can. The timer starts when you begin typing.
                </p>
              </div>
              
              <LiveTimer 
                startTime={startTime}
                userInput={userInput}
                isActive={testState === 'typing'}
              />
              
              <TextDisplay 
                text={currentPassage} 
                userInput={userInput} 
              />
              
              <div className="space-y-4">
                <input
                  ref={inputRef}
                  type="text"
                  value={userInput}
                  onChange={handleInputChange}
                  placeholder="Start typing here..."
                  className="w-full p-4 text-lg border border-border rounded-lg bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                  disabled={testState === 'finished'}
                />
                
                <div className="flex justify-center">
                  <Button 
                    onClick={resetTest}
                    variant="outline"
                    className="px-6"
                  >
                    Reset Test
                  </Button>
                </div>
              </div>
            </div>
          )}

          {testState === 'finished' && results && (
            <Results 
              results={results}
              onRestart={startTest}
              onNewTest={resetTest}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
};
