// 1. Expression interfeysi
interface Expression {
  interpret(context: string): boolean;
}

// 2. Terminal Expression — xabarda berilgan so'z borligini tekshiradi
class WordExpression implements Expression {
  constructor(private word: string) {}

  interpret(context: string): boolean {
    return context.toLowerCase().includes(this.word.toLowerCase());
  }
}

// 3. Non-Terminal Expression — berilgan ifodaning inkorini (yo'qligini) tekshiradi
class NotExpression implements Expression {
  constructor(private expression: Expression) {}

  interpret(context: string): boolean {
    return !this.expression.interpret(context);
  }
}

// 4. Dasturni sinash
function main() {
  const spamWord = new WordExpression("spam");
  const isCleanMessage = new NotExpression(spamWord);

  const messages = [
    "Hello everyone",
    "This is spam",
    "Welcome to Java",
    "Spam message",
  ];

  for (const message of messages) {
    const result = isCleanMessage.interpret(message);
    console.log(`"${message}" -> ${result}`);
  }
}

main();
