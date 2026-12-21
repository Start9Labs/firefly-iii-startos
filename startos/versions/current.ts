import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.23:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.23.

- Fix: the subscriptions total shows the amount still expected rather than a count of subscriptions
- Fix: filters and sorting stay applied correctly after reloading a page
- Fix: filtering for transactions without attachments works
- Fix: Clone and Edit returns to the original transaction instead of the home page
- Fix: rules set to run when a transaction is created no longer fire when transactions are edited in bulk
- Fix: monthly summaries update when a transaction moves to another month
- Fix: missing translations in transaction, subscription and email change screens
- Security: device authorization grants are disabled

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.23)`,
    es_ES: `Firefly III actualizado a 6.7.23.

- Corrección: el total de suscripciones muestra el importe aún previsto en lugar del número de suscripciones
- Corrección: los filtros y la ordenación se aplican correctamente tras recargar una página
- Corrección: el filtro de transacciones sin adjuntos funciona
- Corrección: Clonar y editar vuelve a la transacción original en lugar de a la página de inicio
- Corrección: las reglas configuradas para ejecutarse al crear una transacción ya no se activan al editar transacciones en bloque
- Corrección: los resúmenes mensuales se actualizan cuando una transacción pasa a otro mes
- Corrección: traducciones que faltaban en las pantallas de transacciones, suscripciones y cambio de correo
- Seguridad: las concesiones de autorización de dispositivos están desactivadas

[Notas de la versión completas](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.23)`,
    de_DE: `Firefly III auf 6.7.23 aktualisiert.

- Behoben: Die Summe der Abonnements zeigt den noch erwarteten Betrag statt der Anzahl der Abonnements
- Behoben: Filter und Sortierung werden nach dem Neuladen einer Seite korrekt angewendet
- Behoben: Das Filtern nach Buchungen ohne Anhänge funktioniert
- Behoben: „Klonen und bearbeiten“ kehrt zur ursprünglichen Buchung statt zur Startseite zurück
- Behoben: Regeln, die beim Erstellen einer Buchung ausgelöst werden sollen, werden beim Massenbearbeiten nicht mehr ausgelöst
- Behoben: Monatsübersichten werden aktualisiert, wenn eine Buchung in einen anderen Monat verschoben wird
- Behoben: fehlende Übersetzungen in den Ansichten für Buchungen, Abonnements und E-Mail-Änderung
- Sicherheit: Geräteautorisierungen (Device Grants) sind deaktiviert

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.23)`,
    pl_PL: `Zaktualizowano Firefly III do wersji 6.7.23.

- Poprawka: suma subskrypcji pokazuje kwotę wciąż oczekiwaną zamiast liczby subskrypcji
- Poprawka: filtry i sortowanie są poprawnie stosowane po odświeżeniu strony
- Poprawka: filtrowanie transakcji bez załączników działa
- Poprawka: „Klonuj i edytuj” wraca do oryginalnej transakcji zamiast na stronę główną
- Poprawka: reguły uruchamiane przy tworzeniu transakcji nie uruchamiają się już podczas zbiorczej edycji
- Poprawka: podsumowania miesięczne aktualizują się po przeniesieniu transakcji do innego miesiąca
- Poprawka: brakujące tłumaczenia na ekranach transakcji, subskrypcji i zmiany adresu e-mail
- Bezpieczeństwo: autoryzacja urządzeń (device grants) jest wyłączona

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.23)`,
    fr_FR: `Firefly III mis à jour vers la version 6.7.23.

- Correctif : le total des abonnements affiche le montant encore attendu au lieu du nombre d’abonnements
- Correctif : les filtres et le tri s’appliquent correctement après le rechargement d’une page
- Correctif : le filtre des transactions sans pièce jointe fonctionne
- Correctif : « Cloner et modifier » revient à la transaction d’origine au lieu de la page d’accueil
- Correctif : les règles prévues à la création d’une transaction ne se déclenchent plus lors d’une modification groupée
- Correctif : les résumés mensuels se mettent à jour quand une transaction change de mois
- Correctif : traductions manquantes dans les écrans de transactions, d’abonnements et de changement d’adresse e-mail
- Sécurité : les autorisations d’appareil (device grants) sont désactivées

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.23)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
