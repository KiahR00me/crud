import { and, desc, eq, gt, isNull } from 'drizzle-orm';
import { db } from '../db';
import { verificationCodes } from '../db/schema';

type Purpose = (typeof verificationCodes.$inferSelect)['purpose'];

const CODE_TTL = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const RESEND_INTERVAL = 60 * 1000;

function generateCode() {
  const number = crypto.getRandomValues(new Uint32Array(1))[0] % 1000000;
  return number.toString().padStart(6, '0');
}

function hashCode(code: string) {
  return new Bun.CryptoHasher('sha256').update(code).digest('hex');
}

export async function createCode(
  userId: number,
  purpose: Purpose,
): Promise<string | null> {
  const [latest] = await db
    .select({
      createdAt: verificationCodes.createdAt,
      attempts: verificationCodes.attempts,
    })
    .from(verificationCodes)
    .where(
      and(
        eq(verificationCodes.userId, userId),
        eq(verificationCodes.purpose, purpose),
      ),
    )
    .orderBy(desc(verificationCodes.createdAt))
    .limit(1);

  if (latest && Date.now() - latest.createdAt.getTime() < RESEND_INTERVAL) {
    return null;
  }

  const code = generateCode();

  await db.insert(verificationCodes).values({
    userId,
    purpose,
    codeHash: hashCode(code),
    attempts: 0,
    expiresAt: new Date(Date.now() + CODE_TTL),
  });

  return code;
}

export async function verifyCode(
  userId: number,
  purpose: Purpose,
  code: string,
): Promise<boolean> {
  const [record] = await db
    .select()
    .from(verificationCodes)
    .where(
      and(
        eq(verificationCodes.userId, userId),
        eq(verificationCodes.purpose, purpose),
        isNull(verificationCodes.usedAt),
        gt(verificationCodes.expiresAt, new Date()),
      ),
    )
    .orderBy(desc(verificationCodes.createdAt))
    .limit(1);

  if (!record || record.attempts >= MAX_ATTEMPTS) {
    return false;
  }

  if (record.codeHash !== hashCode(code.trim())) {
    await db
      .update(verificationCodes)
      .set({ attempts: record.attempts + 1 })
      .where(eq(verificationCodes.id, record.id));
    return false;
  }

  await db
    .update(verificationCodes)
    .set({ usedAt: new Date() })
    .where(eq(verificationCodes.id, record.id));
  return true;
}
