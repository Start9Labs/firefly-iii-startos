import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.17:1',
  releaseNotes: {
    en_US: `Fix: a busy Data Importer job no longer fails partway through. Firefly III's readiness check now waits up to 20 seconds for a response, so a slow reply during an import no longer stops the importer and loses the job.`,
    es_ES: `Corrección: un trabajo intenso del Data Importer ya no falla a medias. La comprobación de disponibilidad de Firefly III ahora espera hasta 20 segundos una respuesta, de modo que una respuesta lenta durante una importación ya no detiene el importador ni pierde el trabajo.`,
    de_DE: `Behoben: Ein umfangreicher Data-Importer-Auftrag bricht nicht mehr mittendrin ab. Die Bereitschaftsprüfung von Firefly III wartet jetzt bis zu 20 Sekunden auf eine Antwort, sodass eine langsame Antwort während eines Imports den Importer nicht mehr stoppt und den Auftrag nicht mehr verliert.`,
    pl_PL: `Poprawka: obciążone zadanie Data Importera nie przerywa się już w połowie. Sprawdzenie gotowości Firefly III czeka teraz na odpowiedź do 20 sekund, więc powolna odpowiedź podczas importu nie zatrzymuje już importera i nie powoduje utraty zadania.`,
    fr_FR: `Correctif : une tâche chargée du Data Importer n’échoue plus en cours de route. La vérification de disponibilité de Firefly III attend désormais jusqu’à 20 secondes une réponse, si bien qu’une réponse lente pendant une importation n’arrête plus l’importateur et ne fait plus perdre la tâche.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
