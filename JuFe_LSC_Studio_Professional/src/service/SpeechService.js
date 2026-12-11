export class SpeechService {
  constructor(){const API=window.SpeechRecognition||window.webkitSpeechRecognition;this.supported=!!API;this.recognition=this.supported?new API():null;
    if(this.recognition){this.recognition.lang="es-CO";this.recognition.continuous=true;this.recognition.interimResults=true;}}
  start(handlers){if(!this.recognition)throw new Error("El dictado por voz no está disponible. Usa Chrome o Edge.");
    const r=this.recognition;r.onstart=handlers.onStart;r.onresult=handlers.onResult;r.onerror=handlers.onError;r.onend=handlers.onEnd;r.start();}
  stop(){this.recognition?.stop();}
}
