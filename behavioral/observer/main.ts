// 1. Observer interfeysi — barcha obunachilar uchun umumiy "shartnoma"
interface Observer {
	update(product: string, newPrice: number): void
}

// 2. Observed interfeysi — kuzatiladigan obyekt
interface Observed {
	addObserver(observer: Observer): void
	removeObserver(observer: Observer): void
	notifyObservers(): void
}

// 3. Product — narxi o'zgaradigan mahsulot
class Product implements Observed {
	private observers: Observer[] = [];

	constructor(private name: string, private price: number) { }

	addObserver(observer: Observer): void {
		this.observers.push(observer)
	}

	removeObserver(observer: Observer): void {
		this.observers = this.observers.filter(o => o !== observer)
	}

	notifyObservers(): void {
		for (const observer of this.observers) {
			observer.update(this.name, this.price)
		}
	}

	setPrice(newPrice: number): void {
		if (this.price === newPrice) {
			return // narx o'zgarmadi — hech kimga xabar yo'q
		}
		this.price = newPrice
		this.notifyObservers()
	}
}

// 4. Obunachilar
class EmailSubscriber implements Observer {
	constructor(private email: string) { }

	update(product: string, newPrice: number): void {
		console.log(`Email -> ${this.email}: "${product}" narxi ${newPrice} so'm bo'ldi`)
	}
}

class TelegramSubscriber implements Observer {
	constructor(private username: string) { }

	update(product: string, newPrice: number): void {
		console.log(`Telegram -> @${this.username}: "${product}" narxi ${newPrice} so'm bo'ldi`)
	}
}

// 5. Main
const phone = new Product("Samsung A55", 5500000)

const emailSub = new EmailSubscriber("ali@mail.uz")
const telegramSub = new TelegramSubscriber("vali_uz")

phone.addObserver(emailSub)
phone.addObserver(telegramSub)

console.log("--- 1-o'zgarish ---")
phone.setPrice(5200000)

phone.removeObserver(telegramSub)

console.log("--- 2-o'zgarish ---")
phone.setPrice(4900000)