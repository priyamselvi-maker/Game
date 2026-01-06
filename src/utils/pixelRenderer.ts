import type { Character, Enemy } from '../types/game';

export const pixelRenderer = {
  drawRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    color: string
  ) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  },

  drawGlitchTree(ctx: CanvasRenderingContext2D, x: number, y: number, variant: number, TILE_SIZE: number) {
    const glitchOffset = Math.sin(Date.now() / 200 + variant) * 2;

    this.drawRect(ctx, x + 18, y + 32, 12, 16, '#0a0a1a');
    this.drawRect(ctx, x + 16, y + 30, 16, 2, '#1a1a2e');

    const cyanShades = ['#00ffff', '#00d4d4', '#00aaaa', '#008888'];
    for (let i = 0; i < 4; i++) {
      this.drawRect(ctx, x + 8 + i * 8 + glitchOffset, y + 8 + i * 4, 8, 8, cyanShades[i % 4]);
      this.drawRect(ctx, x + 24 - i * 4, y + 12 + i * 3, 6, 6, cyanShades[(i + 1) % 4]);
    }

    if (Math.random() > 0.7) {
      this.drawRect(ctx, x + Math.random() * 32, y + Math.random() * 24, 2, 2, '#ffffff');
    }
  },

  drawNeonFlora(ctx: CanvasRenderingContext2D, x: number, y: number, type: number) {
    const pulse = Math.sin(Date.now() / 300 + type) * 0.3 + 0.7;

    const pinkShades = [
      `rgba(255, 0, 128, ${pulse})`,
      `rgba(255, 64, 160, ${pulse})`,
      `rgba(255, 128, 192, ${pulse})`
    ];

    for (let i = 0; i < 3; i++) {
      this.drawRect(ctx, x + 16 + i * 6, y + 36 - i * 8, 4, 8 + i * 4, pinkShades[i]);
    }
    this.drawRect(ctx, x + 20, y + 40, 8, 4, pinkShades[0]);
  },

  drawDataStream(ctx: CanvasRenderingContext2D, x: number, y: number, TILE_SIZE: number) {
    const offset = (Date.now() / 50) % TILE_SIZE;

    ctx.strokeStyle = 'rgba(0, 255, 255, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 24, y + offset);
    ctx.lineTo(x + 24, y + offset - TILE_SIZE);
    ctx.stroke();

    this.drawRect(ctx, x + 22, y + offset - 4, 4, 4, '#00ffff');
  },

  drawHero(ctx: CanvasRenderingContext2D, character: Character, TILE_SIZE: number) {
    const x = character.pos.x * TILE_SIZE;
    const y = character.pos.y * TILE_SIZE;
    const bob = Math.sin(Date.now() / 200) * 2;

    this.drawRect(ctx, x + 16, y + 20 + bob, 16, 20, '#1a1a2e');
    this.drawRect(ctx, x + 12, y + 22 + bob, 24, 16, '#00d4ff');
    this.drawRect(ctx, x + 14, y + 24 + bob, 20, 12, '#00ffff');

    this.drawRect(ctx, x + 18, y + 12 + bob, 12, 12, '#ffdbac');
    this.drawRect(ctx, x + 20, y + 14 + bob, 3, 3, '#ffffff');
    this.drawRect(ctx, x + 25, y + 14 + bob, 3, 3, '#ffffff');

    this.drawRect(ctx, x + 22, y + 8 + bob, 4, 6, '#00aaff');
    this.drawRect(ctx, x + 24, y + 4, 4, 4, '#00ffff');
  },

  drawBoss(ctx: CanvasRenderingContext2D, character: Character, TILE_SIZE: number) {
    const x = character.pos.x * TILE_SIZE;
    const y = character.pos.y * TILE_SIZE;
    const float = Math.sin(Date.now() / 400) * 4;
    const glitch = Math.random() > 0.9 ? Math.random() * 4 - 2 : 0;

    for (let i = 0; i < 6; i++) {
      const capeX = x + 8 + glitch;
      const capeY = y + 28 + float + i * 6;
      this.drawRect(ctx, capeX - i * 2, capeY, 32 + i * 4, 4, `rgba(88, 0, 128, ${0.8 - i * 0.1})`);
    }

    this.drawRect(ctx, x + 12, y + 24 + float, 24, 28, '#1a0a2e');
    this.drawRect(ctx, x + 14, y + 26 + float, 20, 24, '#2a1a3e');
    this.drawRect(ctx, x + 16, y + 16 + float, 16, 12, '#0a0a1a');

    this.drawRect(ctx, x + 14, y + 20 + float, 20, 4, '#ff0000');
    this.drawRect(ctx, x + 12, y + 21 + float, 24, 2, '#ff3333');

    if (Math.random() > 0.8) {
      this.drawRect(ctx, x + Math.random() * 48, y + Math.random() * 48, 2, 2, '#ff0066');
    }

    this.drawRect(ctx, x + 20, y + 8 + float, 8, 8, '#5800aa');
  },

  drawEnemy(ctx: CanvasRenderingContext2D, character: Enemy, TILE_SIZE: number) {
    const x = character.pos.x * TILE_SIZE;
    const y = character.pos.y * TILE_SIZE;
    const bob = Math.sin(Date.now() / 250) * 1.5;

    if (character.id === 'glitch_sprite') {
      this.drawRect(ctx, x + 16, y + 20 + bob, 16, 20, '#ff00ff');
      this.drawRect(ctx, x + 18, y + 22 + bob, 12, 16, '#ff0080');
      this.drawRect(ctx, x + 20, y + 14 + bob, 3, 3, '#ffff00');
      this.drawRect(ctx, x + 25, y + 14 + bob, 3, 3, '#ffff00');
    } else if (character.id === 'data_wraith') {
      this.drawRect(ctx, x + 14, y + 18 + bob, 20, 24, 'rgba(0, 200, 255, 0.8)');
      this.drawRect(ctx, x + 16, y + 20 + bob, 16, 20, 'rgba(0, 255, 255, 0.6)');
      this.drawRect(ctx, x + 20, y + 14 + bob, 4, 4, '#ffffff');
    } else if (character.id === 'void_echo') {
      this.drawRect(ctx, x + 12, y + 16 + bob, 24, 26, 'rgba(100, 0, 150, 0.9)');
      this.drawRect(ctx, x + 14, y + 18 + bob, 20, 22, 'rgba(150, 0, 200, 0.7)');
      this.drawRect(ctx, x + 18, y + 12 + bob, 12, 12, '#ff00ff');
      this.drawRect(ctx, x + 20, y + 14 + bob, 3, 3, '#ffff00');
      this.drawRect(ctx, x + 25, y + 14 + bob, 3, 3, '#ffff00');
    }
  },

  drawEnvironment(
    ctx: CanvasRenderingContext2D,
    TILE_SIZE: number,
    GRID_WIDTH: number,
    GRID_HEIGHT: number
  ) {
    ctx.fillStyle = '#0a0614';
    ctx.fillRect(0, 0, GRID_WIDTH * TILE_SIZE, GRID_HEIGHT * TILE_SIZE);

    for (let y = 0; y < GRID_HEIGHT; y++) {
      for (let x = 0; x < GRID_WIDTH; x++) {
        const tileVariant = (x * 13 + y * 17) % 3;
        if (tileVariant === 0) {
          this.drawRect(ctx, x * TILE_SIZE + 20, y * TILE_SIZE + 20, 8, 8, 'rgba(0, 255, 255, 0.1)');
        }
      }
    }
  }
};