import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.20:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.20.

- Fix: date selection works again
- Fix: input suggestions no longer appear in the wrong place on iPhone
- Fix: the clone and edit buttons no longer trigger the action twice

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.20)`,
    es_ES: `Firefly III actualizado a 6.7.20.

- Corrección: la selección de fechas vuelve a funcionar
- Corrección: las sugerencias de los campos ya no aparecen fuera de lugar en iPhone
- Corrección: los botones de clonar y editar ya no ejecutan la acción dos veces

[Notas de la versión completas](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.20)`,
    de_DE: `Firefly III auf 6.7.20 aktualisiert.

- Behoben: Die Datumsauswahl funktioniert wieder
- Behoben: Eingabevorschläge erscheinen auf dem iPhone nicht mehr an falscher Stelle
- Behoben: Die Schaltflächen zum Klonen und Bearbeiten lösen die Aktion nicht mehr doppelt aus

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.20)`,
    pl_PL: `Zaktualizowano Firefly III do wersji 6.7.20.

- Poprawka: wybór daty znów działa
- Poprawka: podpowiedzi pól nie pojawiają się już w niewłaściwym miejscu na iPhonie
- Poprawka: przyciski klonowania i edycji nie wykonują już akcji dwukrotnie

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.20)`,
    fr_FR: `Firefly III mis à jour vers la version 6.7.20.

- Correctif : la sélection de date fonctionne de nouveau
- Correctif : les suggestions de saisie n’apparaissent plus au mauvais endroit sur iPhone
- Correctif : les boutons de clonage et de modification ne déclenchent plus l’action deux fois

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.20)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
