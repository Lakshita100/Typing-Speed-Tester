interface TextDisplayProps {
  text: string;
  userInput: string;
}

export const TextDisplay = ({ text, userInput }: TextDisplayProps) => {
  const renderCharacters = () => {
    return text.split('').map((char, index) => {
      let className = 'font-mono text-xl leading-relaxed ';
      
      if (index < userInput.length) {
        // Character has been typed
        if (userInput[index] === char) {
          className += 'text-correct bg-correct/10';
        } else {
          className += 'text-incorrect bg-incorrect/20';
        }
      } else if (index === userInput.length) {
        // Current character to type
        className += 'text-current bg-current/20 animate-pulse';
      } else {
        // Characters not yet typed
        className += 'text-muted-foreground';
      }
      
      return (
        <span key={index} className={className}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      );
    });
  };

  return (
    <div className="relative">
      <div className="bg-muted/30 rounded-lg p-6 border border-border/50 min-h-[120px] ">
        <div className="text-left leading-relaxed whitespace-pre-wrap break-words">
          {renderCharacters()}
        </div>
      </div>
      
      {/* Progress indicator */}
      <div className="mt-4">
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${Math.min((userInput.length / text.length) * 100, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-sm text-muted-foreground mt-1">
          <span>{userInput.length} / {text.length} characters</span>
          <span>{Math.round((userInput.length / text.length) * 100)}% complete</span>
        </div>
      </div>
    </div>
  );
};
