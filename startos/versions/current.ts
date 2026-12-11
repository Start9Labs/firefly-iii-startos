import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.17:1',
  releaseNotes: {
    en_US: `- Fix: large Data Importer imports run to completion while Firefly III is busy
- New: a Set Time Zone action, which sets the time zone Firefly III uses for every account and for scheduled tasks`,
    es_ES: `- Corrección: las importaciones grandes del Data Importer se completan aunque Firefly III esté ocupado
- Nuevo: una acción Establecer zona horaria, que define la zona horaria que Firefly III usa en todas las cuentas y en las tareas programadas`,
    de_DE: `- Behoben: Große Importe mit dem Data Importer laufen vollständig durch, auch wenn Firefly III ausgelastet ist
- Neu: eine Aktion „Zeitzone festlegen“, die die Zeitzone festlegt, die Firefly III für alle Konten und für geplante Aufgaben verwendet`,
    pl_PL: `- Poprawka: duże importy w Data Importerze kończą się pomyślnie, nawet gdy Firefly III jest obciążony
- Nowość: akcja Ustaw strefę czasową, która ustawia strefę czasową używaną przez Firefly III dla wszystkich kont i zadań zaplanowanych`,
    fr_FR: `- Correctif : les importations volumineuses du Data Importer vont jusqu’au bout même lorsque Firefly III est occupé
- Nouveau : une action Définir le fuseau horaire, qui définit le fuseau horaire utilisé par Firefly III pour tous les comptes et pour les tâches planifiées`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
