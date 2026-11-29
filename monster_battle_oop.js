// Гра «Битва з монстром» — версія з ООП

// ===== Батьківський клас: спільне для гравця і монстра =====
class Character {
  // приватне поле: здоров'я змінюється лише через методи класу
  #health;

  constructor(name, health, attackPower, title, titleGenitive) {
    this.name = name;
    this.#health = health;
    this.attackPower = attackPower;
    this.title = title;                 // «Гравець» / «Монстр»
    this.titleGenitive = titleGenitive; // «гравця» / «монстра»
  }

  // здоров'я можна лише прочитати, напряму змінити не можна
  get health() {
    return this.#health;
  }

  // атака іншого персонажа
  attack(target) {
    console.log(`${this.name} атакує ${target.titleGenitive}!`);
    target.takeDamage(this.attackPower);
    console.log(`Здоров'я ${target.titleGenitive}: ${target.health} HP`);
  }

  // зменшення здоров'я (не нижче 0)
  takeDamage(amount) {
    this.#health -= amount;
    if (this.#health < 0) {
      this.#health = 0;
    }
  }

  // відновлення здоров'я
  heal(amount) {
    this.#health += amount;
  }

  // чи живий персонаж
  isAlive() {
    return this.#health > 0;
  }

  // поточний стан
  showStatus() {
    console.log(`${this.title}: ${this.name}`);
    console.log(`Здоров'я: ${this.#health} HP`);
  }
}

// ===== Гравець =====
class Player extends Character {
  constructor(name) {
    super(name, 100, 20, 'Гравець', 'гравця');
    this.inventory = ['Меч', 'Щит', 'Зілля здоров\'я'];
  }

  // якщо здоров'я мало і є зілля — гравець його випиває
  usePotion() {
    const index = this.inventory.indexOf('Зілля здоров\'я');
    if (this.health < 30 && index !== -1) {
      this.heal(30);
      this.inventory.splice(index, 1);
      console.log(`${this.name} випиває зілля здоров'я! Здоров'я: ${this.health} HP`);
    }
  }

  // опис предметів інвентаря
  showInventory() {
    console.log('Інвентар гравця:');
    for (let i = 0; i < this.inventory.length; i++) {
      let description;
      switch (this.inventory[i]) {
        case 'Меч':
          description = 'зброя для атаки';
          break;
        case 'Щит':
          description = 'захист від ударів';
          break;
        case 'Зілля здоров\'я':
          description = 'відновлює 30 HP';
          break;
        default:
          description = 'невідомий предмет';
      }
      console.log(`- ${this.inventory[i]}: ${description}`);
    }
  }
}

// ===== Монстр =====
class Monster extends Character {
  constructor(name) {
    super(name, 80, 15, 'Монстр', 'монстра');
  }
}

// ===== Створення персонажів =====
const player = new Player('Герой');
const monster = new Monster('Гоблін');

// ===== Битва =====
console.log('Гра «Битва з монстром»');
console.log('');
player.showStatus();
console.log('');
monster.showStatus();
console.log('');
player.showInventory();


let round = 1;
while (player.isAlive() && monster.isAlive()) {
  console.log('');
  console.log(`=== Раунд ${round} ===`);

  player.attack(monster);

  // монстр атакує, лише якщо ще живий
  if (monster.isAlive()) {
    console.log('');
    monster.attack(player);
    player.usePotion();
  }

  round++;
}

// ===== Результат =====
console.log('');
console.log('=== Результат битви ===');
player.showStatus();
console.log('');
monster.showStatus();
console.log('');

if (player.isAlive() && !monster.isAlive()) {
  console.log('🏆 Перемога!');
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log('💀 Поразка...');
  console.log(`${monster.name} переміг гравця.`);
}