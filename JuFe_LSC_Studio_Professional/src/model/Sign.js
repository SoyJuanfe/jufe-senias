export class Sign {
  constructor({ key, label, source, duration, frames, kind = "word", validated = false }) {
    Object.assign(this, { key, label, source, duration, frames, kind, validated });
  }
}
