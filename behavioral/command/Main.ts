// 1. Command interfeysi
interface Command {
  execute(): void;
}

// 2. Receiver (Qabul qiluvchi qurilmalar)
class Light {
  turnOn(): void {
    console.log("Chiroq yoqildi");
  }

  turnOff(): void {
    console.log("Chiroq o'chirildi");
  }
}

class AirConditioner {
  turnOn(): void {
    console.log("Konditsioner yoqildi");
  }

  turnOff(): void {
    console.log("Konditsioner o'chirildi");
  }
}

// 3. Concrete Commands (Har bir amal uchun alohida komanda)
class LightOnCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.turnOn();
  }
}

class LightOffCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.turnOff();
  }
}

class AirConditionerOnCommand implements Command {
  constructor(private ac: AirConditioner) {}

  execute(): void {
    this.ac.turnOn();
  }
}

class AirConditionerOffCommand implements Command {
  constructor(private ac: AirConditioner) {}

  execute(): void {
    this.ac.turnOff();
  }
}

// 4. Invoker (Boshqaruv pulti — faqat Command interfeysi orqali ishlaydi)
class RemoteControl {
  private command: Command | null = null;

  setCommand(command: Command): void {
    this.command = command;
  }

  pressButton(): void {
    if (!this.command) {
      console.log("Komanda biriktirilmagan!");
      return;
    }
    this.command.execute();
  }
}

// 5. Main — dasturning ishlashini namoyish qilish
class Main {
  static run(): void {
    const light = new Light();
    const ac = new AirConditioner();

    const lightOn = new LightOnCommand(light);
    const lightOff = new LightOffCommand(light);
    const acOn = new AirConditionerOnCommand(ac);
    const acOff = new AirConditionerOffCommand(ac);

    const remote = new RemoteControl();

    remote.setCommand(lightOn);
    remote.pressButton();

    remote.setCommand(lightOff);
    remote.pressButton();

    remote.setCommand(acOn);
    remote.pressButton();

    remote.setCommand(acOff);
    remote.pressButton();
  }
}

Main.run();
