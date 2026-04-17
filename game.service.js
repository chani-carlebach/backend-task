const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// פונקציית עזר לחיבור ראשוני (עבור Docker)
async function initConnection(retries = 5) {
  while (retries > 0) {
    try {
      await prisma.$connect();
      return;
    } catch (err) {
      retries -= 1;
      await new Promise(res => setTimeout(res, 5000));
    }
  }
  throw new Error("Could not connect to DB");
}

async function joinGame(userId, gameId) {
  // 1. לוודא שהמשחק קיים והסטטוס הוא Waiting [cite: 20]
  const game = await prisma.game.findUnique({
    where: { id: gameId }
  });

  if (!game) throw new Error("Game not found");
  if (game.status !== 'Waiting') throw new Error("Game already started or finished"); // 

  // 2. לוודא שהמשתמש עדיין לא רשום למשחק זה [cite: 21]
  const existing = await prisma.gameParticipant.findUnique({
    where: {
      userId_gameId: { userId, gameId }
    }
  });

  if (existing) throw new Error("User already registered for this game"); // 

  // 3. רישום המשתמש בתפקיד Player [cite: 22]
  return await prisma.gameParticipant.create({
    data: {
      userId,
      gameId,
      role: 'Player'
    }
  });
}

// פונקציה ליצירת נתוני דמי עבור main.js [cite: 26]
async function createSeedData() {
  const user = await prisma.user.upsert({
    where: { username: 'test_user' },
    update: {},
    create: { username: 'test_user' }
  });

  const game = await prisma.game.create({
    data: { status: 'Waiting' }
  });

  return { user, game };
}

module.exports = { initConnection, joinGame, createSeedData, prisma };