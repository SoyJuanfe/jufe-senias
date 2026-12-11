export class PracticeSession {
  constructor(text, tokens, createdAt = new Date().toISOString()) {
    this.id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
    this.text = text; this.tokens = tokens; this.createdAt = createdAt;
  }
}
