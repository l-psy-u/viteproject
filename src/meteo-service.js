const baseUrl = "https://api.open-meteo.com/v1/forecast?latitude=44.412620376857404&longitude=8.806&hourly=temperature_2m,rain,weather_code,wind_speed_10m";

export class MeteoService {
    static ApiUrl = baseUrl;
    constructor () {
    }
    getmeteoData() {
        return fetch(MeteoService.ApiUrl)
        .then(response => response.json())
        .then(data => this.transformData(data))
        .then(transformerData =>console.log(transformerData)) //se voglio proiettare nel conolosole serve mettere un  questa riga
        .catch(error => console.error('Aiuuutoooo!', error));
    }
    transformData(data) {
     const times = data.hourly.time;
    const temperatures = data.hourly.temperature_2m;
    const rain = data.hourly.rain;
    const codes = data.hourly.weather_code;
    const wind = data.hourly.wind_speed_10m;

    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

    const todayMeteo = [];

    for (let i = 0; i < times.length; i++) {
        if (times[i].startsWith(today)) {
            todayMeteo.push({
                time: times[i],
                temperature: temperatures[i],
                rain: rain[i],
                code: codes[i],
                wind: wind[i]
            });
        }
    }

    return todayMeteo;
}
}
