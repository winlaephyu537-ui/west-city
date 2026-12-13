import Phaser from 'phaser';
import './style.css';

const WORLD_WIDTH = 2400;
const WORLD_HEIGHT = 1800;
const PLAYER_SPEED = 230;

class WestCityScene extends Phaser.Scene {
  constructor() {
    super('WestCity');
    this.isPaused = false;
  }

  create() {
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    this.drawCity();

    this.player = this.add.container(420, 420);
    const shadow = this.add.ellipse(0, 12, 27, 12, 0x000000, 0.28);
    const body = this.add.rectangle(0, 0, 20, 28, 0xe7bd72);
    body.setStrokeStyle(2, 0x342a24);
    const head = this.add.circle(0, -13, 8, 0xf0c99e);
    this.player.add([shadow, body, head]);

    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);
    this.player.body.setSize(18, 24);
    this.player.body.setOffset(-9, -12);

    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setZoom(1);

    this.keys = this.input.keyboard.addKeys({
      up: 'W', down: 'S', left: 'A', right: 'D',
      arrowUp: 'UP', arrowDown: 'DOWN',
      arrowLeft: 'LEFT', arrowRight: 'RIGHT',
      pause: 'ESC'
    });

    this.addHud();
    this.input.keyboard.on('keydown-ESC', () => this.togglePause());
    this.scale.on('resize', () => this.layoutHud());
  }

  drawCity() {
    const g = this.add.graphics();
    g.fillStyle(0x263a32, 1);
    g.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    // A simple original city grid: broad roads, sidewalks and building blocks.
    const roadXs = [180, 760, 1340, 1920];
    const roadYs = [180, 760, 1340];

    g.fillStyle(0x343a40, 1);
    for (const x of roadXs) g.fillRect(x, 0, 150, WORLD_HEIGHT);
    for (const y of roadYs) g.fillRect(0, y, WORLD_WIDTH, 150);

    g.lineStyle(3, 0xc5ad73, 0.55);
    for (const x of roadXs) {
      g.lineBetween(x + 75, 0, x + 75, WORLD_HEIGHT);
    }
    for (const y of roadYs) {
      g.lineBetween(0, y + 75, WORLD_WIDTH, y + 75);
    }

    const blocks = [
      [390, 360, 260, 250], [970, 360, 260, 250], [1550, 360, 260, 250],
      [390, 940, 260, 250], [970, 940, 260, 250], [1550, 940, 260, 250],
      [390, 1520, 260, 190], [970, 1520, 260, 190], [1550, 1520, 260, 190]
    ];

    blocks.forEach(([x, y, w, h], index) => {
      const colors = [0x59616a, 0x6b6258, 0x4d5b62];
      g.fillStyle(0x18231f, 0.35);
      g.fillRoundedRect(x + 8, y + 10, w, h, 8);
      g.fillStyle(colors[index % colors.length], 1);
      g.fillRoundedRect(x, y, w, h, 8);
      g.lineStyle(3, 0x9b9b8e, 0.65);
      g.strokeRoundedRect(x, y, w, h, 8);
      g.fillStyle(0x9aabac, 0.5);
      for (let wx = x + 24; wx < x + w - 16; wx += 48) {
        for (let wy = y + 22; wy < y + h - 12; wy += 48) {
          g.fillRect(wx, wy, 19, 15);
        }
      }
    });

    // Park area and trees.
    g.fillStyle(0x315c43, 1);
    g.fillRoundedRect(1990, 880, 300, 340, 18);
    for (let i = 0; i < 18; i += 1) {
      const x = 2020 + (i % 4) * 68;
      const y = 910 + Math.floor(i / 4) * 66;
      g.fillStyle(0x183d2c, 1);
      g.fillCircle(x + 3, y + 5, 18);
      g.fillStyle(0x4f8656, 1);
      g.fillCircle(x, y, 18);
    }

    // City limits.
    g.lineStyle(10, 0x111820, 1);
    g.strokeRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  }

  addHud() {
    this.hud = this.add.container(18, 18).setScrollFactor(0).setDepth(100);
    const panel = this.add.rectangle(0, 0, 260, 82, 0x10151b, 0.88)
      .setOrigin(0).setStrokeStyle(1, 0xd3ad68, 0.8);
    const title = this.add.text(14, 10, 'WEST CITY', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#f2c879',
      letterSpacing: 2
    });
    this.statusText = this.add.text(14, 42, 'FREE ROAM  •  DISTRICT 01', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '11px',
      color: '#d8dedb'
    });
    this.hud.add([panel, title, this.statusText]);

    this.helpText = this.add.text(18, 112, 'WASD / ARROWS  MOVE     ESC  PAUSE', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '12px',
      color: '#ffffff',
      backgroundColor: '#10151bcc',
      padding: { x: 9, y: 7 }
    }).setScrollFactor(0).setDepth(100);

    this.pauseText = this.add.text(
      this.scale.width / 2,
      this.scale.height / 2,
      'PAUSED\nPress ESC to continue',
      {
        fontFamily: 'Arial, sans-serif',
        fontSize: '28px',
        fontStyle: 'bold',
        color: '#ffffff',
        align: 'center',
        backgroundColor: '#10151bdd',
        padding: { x: 24, y: 18 }
      }
    ).setOrigin(0.5).setScrollFactor(0).setDepth(200).setVisible(false);

    this.layoutHud();
  }

  layoutHud() {
    if (this.pauseText) {
      this.pauseText.setPosition(this.scale.width / 2, this.scale.height / 2);
    }
  }

  togglePause() {
    this.isPaused = !this.isPaused;
    this.pauseText.setVisible(this.isPaused);
    if (this.isPaused) {
      this.physics.world.pause();
      this.statusText.setText('GAME PAUSED');
    } else {
      this.physics.world.resume();
      this.statusText.setText('FREE ROAM  •  DISTRICT 01');
    }
  }

  update() {
    if (this.isPaused || !this.player?.body) return;

    const left = this.keys.left.isDown || this.keys.arrowLeft.isDown;
    const right = this.keys.right.isDown || this.keys.arrowRight.isDown;
    const up = this.keys.up.isDown || this.keys.arrowUp.isDown;
    const down = this.keys.down.isDown || this.keys.arrowDown.isDown;

    let vx = Number(right) - Number(left);
    let vy = Number(down) - Number(up);
    const length = Math.hypot(vx, vy) || 1;
    vx /= length;
    vy /= length;

    this.player.body.setVelocity(vx * PLAYER_SPEED, vy * PLAYER_SPEED);
  }
}

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#263a32',
  scale: {
    mode: Phaser.Scale.RESIZE,
    width: 1280,
    height: 720,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      debug: false
    }
  },
  scene: [WestCityScene]
});

window.addEventListener('beforeunload', () => game.destroy(true));
