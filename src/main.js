import "../src/style.css";
import { MeteoService } from "./meteo-service";
const meteoService = new MeteoService();
meteoService.getmeteoData();