import { extractSignalFromTranscript } from "@dbio/core";
import profile from "#dbio/profile";

export default defineEventHandler(async (event) => {
  const body = await readBody<{ transcript?: string }>(event);
  const transcript = body?.transcript?.trim();

  if (!transcript) {
    throw createError({
      statusCode: 400,
      statusMessage: "Transcript is required."
    });
  }

  return extractSignalFromTranscript(transcript, profile);
});
