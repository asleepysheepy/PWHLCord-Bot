-- CreateTable
CREATE TABLE "BirthdayFeed" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "guildId" TEXT NOT NULL,
    "feedId" TEXT NOT NULL,
    CONSTRAINT "BirthdayFeed_guildId_fkey" FOREIGN KEY ("guildId") REFERENCES "GuildConfig" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
