// 1. Ticket klassi
class Ticket {
  constructor(
    public id: number,
    public message: string,
    public level: number // 1 - oddiy, 2 - o'rtacha, 3 - murakkab, 4 - kritik
  ) {}
}

// 2. SupportHandler abstrakt klassi
abstract class SupportHandler {
  protected next: SupportHandler | null = null;

  setNext(next: SupportHandler): SupportHandler {
    this.next = next;
    return next;
  }

  handle(t: Ticket): void {
    if (this.canHandle(t)) {
      this.process(t);
      return; // Tiket hal qilindi, zanjir to'xtaydi
    }

    if (this.next) {
      this.next.handle(t);
    } else {
      console.log(`Tiket #${t.id} hal qilinmadi!`);
    }
  }

  abstract canHandle(t: Ticket): boolean;
  abstract process(t: Ticket): void;
}

// 3. Aniq ishlovchilar (Concrete Handlers)
class ChatBot extends SupportHandler {
  canHandle(t: Ticket): boolean {
    return t.level === 1;
  }

  process(t: Ticket): void {
    console.log(`[Bot] Tiket #${t.id} hal qilindi: ${t.message}`);
  }
}

class Operator extends SupportHandler {
  canHandle(t: Ticket): boolean {
    return t.level === 2;
  }

  process(t: Ticket): void {
    console.log(`[Operator] Tiket #${t.id} hal qilindi: ${t.message}`);
  }
}

class Manager extends SupportHandler {
  canHandle(t: Ticket): boolean {
    return t.level === 3;
  }

  process(t: Ticket): void {
    console.log(`[Menejer] Tiket #${t.id} hal qilindi: ${t.message}`);
  }
}

// 4. Main funksiyasi / Zanjirni yig'ish va ishga tushirish
function main() {
  const bot = new ChatBot();
  const operator = new Operator();
  const manager = new Manager();

  // Zanjirni yig'amiz: ChatBot -> Operator -> Manager
  bot.setNext(operator).setNext(manager);

  // 4 ta tiket yaratamiz
  const tickets = [
    new Ticket(1, "Parolni qanday o'zgartiraman?", 1),
    new Ticket(2, "To'lov o'tmadi", 2),
    new Ticket(3, "Pulni qaytarish", 3),
    new Ticket(4, "Ma'lumotlar sizib chiqdi", 4),
  ];

  // Tiketlarni zanjirga yuboramiz
  for (const ticket of tickets) {
    bot.handle(ticket);
  }
}

main();
