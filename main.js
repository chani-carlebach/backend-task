const gameService = require('./game.service');

async function main() {
  try {
    // 1. התחברות למסד הנתונים [cite: 25]
    await gameService.initConnection();

    // 2. יצירת נתוני דמי (User ו-Game בסטטוס Waiting) [cite: 26]
    const { user, game } = await gameService.createSeedData();

    // 3. קריאה לפונקציית joinGame [cite: 27]
    await gameService.joinGame(user.id, game.id);

    // 4. הדפסת הודעת הצלחה [cite: 28]
    console.log("Success: User joined game");
  } catch (error) {
    // הדפסת שגיאה אם הפעולה נכשלה [cite: 29]
    console.error("Error:", error.message);
  } finally {
    await gameService.prisma.$disconnect();
    process.exit(0);
  }
}

main();