// Гра «Битва з монстром»

// ===== Гравець і монстр (об'єкти) =====
const player = {
  name: 'Герой',
  health: 100,
  attackPower: 20,
};

const monster = {
  name: 'Гоблін',
  health: 80,
  attackPower: 15,
};

// ===== Інвентар гравця (масив) =====
const inventory = ['Меч', 'Щит', 'Зілля здоров\'я'];

// ===== Функції =====

// Гравець атакує монстра
function attack() {
  console.log(`${player.name} атакує монстра!`);
  monster.health -= player.attackPower;
  if (monster.health < 0) {
    monster.health = 0;
  }
  console.log(`Здоров'я монстра: ${monster.health} HP`);
}

// Монстр атакує гравця
function monsterAttack() {
  console.log('Монстр атакує гравця!');
  player.health -= monster.attackPower;
  if (player.health < 0) {
    player.health = 0;
  }
  console.log(`Здоров'я гравця: ${player.health} HP`);
}

// Якщо здоров'я мало і є зілля — гравець його випиває
function usePotion() {
  const index = inventory.indexOf('Зілля здоров\'я');
  if (player.health < 30 && index !== -1) {
    player.health += 30;
    inventory.splice(index, 1);
    console.log(`${player.name} випиває зілля здоров'я! Здоров'я: ${player.health} HP`);
  }
}

// Поточний стан гравця та монстра
function showStatus() {
  console.log(`Гравець: ${player.name}`);
  console.log(`Здоров'я: ${player.health} HP`);
  console.log('');
  console.log(`Монстр: ${monster.name}`);
  console.log(`Здоров'я: ${monster.health} HP`);
}

// Опис предметів інвентаря
function showInventory() {
  console.log('Інвентар гравця:');
  for (let i = 0; i < inventory.length; i++) {
    let description;
    switch (inventory[i]) {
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
    console.log(`- ${inventory[i]}: ${description}`);
  }
}

// ===== Битва =====
console.log('Гра «Битва з монстром»');
console.log('');
showStatus();
console.log('');
showInventory();

let round = 1;
while (player.health > 0 && monster.health > 0) {
  console.log('');
  console.log(`=== Раунд ${round} ===`);

  attack();

  // монстр атакує, лише якщо ще живий
  if (monster.health > 0) {
    console.log('');
    monsterAttack();
    usePotion();
  }

  round++;
}

// ===== Результат =====
console.log('');
console.log('=== Результат битви ===');
showStatus();
console.log('');

if (player.health > 0 && monster.health <= 0) {
  console.log('🏆 Перемога!');
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log('💀 Поразка...');
  console.log(`${monster.name} переміг гравця.`);
}