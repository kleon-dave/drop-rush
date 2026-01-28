let coin = 0;
let energy = 10;

const coinEl = document.getElementById('coin');
const energyEl = document.getElementById('energy');
const clickBtn = document.getElementById('clickBtn');

clickBtn.addEventListener('click', () => {
  if(energy > 0){
    coin += 0.1;
    energy -= 1;
    coinEl.textContent = coin.toFixed(1);
    energyEl.textContent = energy;
  } else {
    alert('Нет энергии! Жди или используй сундук/колесо.');
  }
});