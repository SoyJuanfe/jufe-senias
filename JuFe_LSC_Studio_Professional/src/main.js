import { SignCatalogRepository } from "./repository/SignCatalogRepository.js";
import { SessionRepository } from "./repository/SessionRepository.js";
import { FavoritesRepository } from "./repository/FavoritesRepository.js";
import { InterpreterService } from "./service/InterpreterService.js";
import { SpeechService } from "./service/SpeechService.js";
import { ExportService } from "./service/ExportService.js";
import { DOMView } from "./ui/DOMView.js";
import { AvatarAnimator } from "./ui/AvatarAnimator.js";
import { AppController } from "./controller/AppController.js";

const view=new DOMView();
const catalog=new SignCatalogRepository();
const animator=new AvatarAnimator(view);
new AppController({view,catalog,interpreter:new InterpreterService(catalog),sessions:new SessionRepository(),
  favorites:new FavoritesRepository(),speech:new SpeechService(),animator,exporter:new ExportService()});
view.updateText();
window.addEventListener("beforeunload",()=>animator.destroy());
