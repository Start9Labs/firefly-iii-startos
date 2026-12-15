import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.19:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.19.

- Fix: pages that could fail to display load again
- Fix: dashboard charts no longer stay empty or keep spinning
- Fix: the primary-currency amount is no longer cleared when a transaction's foreign currency is the primary currency
- Fix: saving an edit returns to the page you came from on more pages

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.19)`,
    es_ES: `Firefly III actualizado a 6.7.19.

- Corrección: las páginas que podían no mostrarse vuelven a cargar
- Corrección: los gráficos del panel ya no se quedan vacíos ni cargando indefinidamente
- Corrección: el importe en la moneda principal ya no se borra cuando la moneda extranjera de una transacción es la moneda principal
- Corrección: al guardar una edición se vuelve a la página de origen en más páginas

[Notas de la versión completas](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.19)`,
    de_DE: `Firefly III auf 6.7.19 aktualisiert.

- Behoben: Seiten, die nicht angezeigt werden konnten, laden wieder
- Behoben: Diagramme im Dashboard bleiben nicht mehr leer oder laden endlos
- Behoben: Der Betrag in der Hauptwährung wird nicht mehr gelöscht, wenn die Fremdwährung einer Transaktion die Hauptwährung ist
- Behoben: Nach dem Speichern einer Bearbeitung kehren mehr Seiten zur Ausgangsseite zurück

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.19)`,
    pl_PL: `Zaktualizowano Firefly III do wersji 6.7.19.

- Poprawka: strony, które mogły się nie wyświetlać, znów się ładują
- Poprawka: wykresy na pulpicie nie pozostają już puste ani nie ładują się bez końca
- Poprawka: kwota w walucie głównej nie jest już czyszczona, gdy walutą obcą transakcji jest waluta główna
- Poprawka: zapisanie edycji wraca do strony źródłowej na większej liczbie stron

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.19)`,
    fr_FR: `Firefly III mis à jour vers la version 6.7.19.

- Correctif : les pages qui pouvaient ne pas s’afficher se chargent de nouveau
- Correctif : les graphiques du tableau de bord ne restent plus vides ni en chargement permanent
- Correctif : le montant en devise principale n’est plus effacé lorsque la devise étrangère d’une transaction est la devise principale
- Correctif : l’enregistrement d’une modification ramène à la page d’origine sur davantage de pages

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.19)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
