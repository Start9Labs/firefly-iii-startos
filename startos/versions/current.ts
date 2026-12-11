import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.17:1',
  releaseNotes: {
    en_US: `- Fix: large Data Importer imports run to completion while Firefly III is busy`,
    es_ES: `- Corrección: las importaciones grandes del Data Importer se completan aunque Firefly III esté ocupado`,
    de_DE: `- Behoben: Große Importe mit dem Data Importer laufen vollständig durch, auch wenn Firefly III ausgelastet ist`,
    pl_PL: `- Poprawka: duże importy w Data Importerze kończą się pomyślnie, nawet gdy Firefly III jest obciążony`,
    fr_FR: `- Correctif : les importations volumineuses du Data Importer vont jusqu’au bout même lorsque Firefly III est occupé`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
