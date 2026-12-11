import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.15:1',
  releaseNotes: {
    en_US:
      'Firefly III stops without waiting for a running health check to finish.',
    es_ES:
      'Firefly III se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'Firefly III wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'Firefly III zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'Firefly III s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
