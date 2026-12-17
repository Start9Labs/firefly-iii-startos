import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.21:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.21.

- New: charts on the dashboard can be hidden
- Fix: the reset-form checkbox clears the form after saving a withdrawal
- Fix: "return here to create another one" no longer turns the next transaction into a split
- Fix: cloning a transaction from search results works
- Fix: the subscriptions total no longer counts the full amount of yearly subscriptions
- Security: preference names with accented characters are now filtered

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.21)`,
    es_ES: `Firefly III actualizado a 6.7.21.

- Novedad: los gráficos del panel se pueden ocultar
- Corrección: la casilla para restablecer el formulario lo vacía tras guardar un retiro
- Corrección: «volver aquí para crear otra» ya no convierte la siguiente transacción en una división
- Corrección: clonar una transacción desde los resultados de búsqueda funciona
- Corrección: el total de suscripciones ya no suma el importe completo de las suscripciones anuales
- Seguridad: ahora se filtran los nombres de preferencias con caracteres acentuados

[Notas de la versión completas](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.21)`,
    de_DE: `Firefly III auf 6.7.21 aktualisiert.

- Neu: Diagramme im Dashboard lassen sich ausblenden
- Behoben: Das Kontrollkästchen zum Zurücksetzen leert das Formular nach dem Speichern einer Ausgabe
- Behoben: „Hierher zurückkehren, um eine weitere zu erstellen“ macht die nächste Buchung nicht mehr zur Splitbuchung
- Behoben: Das Klonen einer Buchung aus den Suchergebnissen funktioniert
- Behoben: Die Summe der Abonnements zählt jährliche Abonnements nicht mehr mit dem vollen Betrag
- Sicherheit: Einstellungsnamen mit Akzentzeichen werden jetzt gefiltert

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.21)`,
    pl_PL: `Zaktualizowano Firefly III do wersji 6.7.21.

- Nowość: wykresy na pulpicie można ukryć
- Poprawka: pole resetowania formularza czyści go po zapisaniu wypłaty
- Poprawka: „wróć tutaj, aby utworzyć kolejną” nie zamienia już następnej transakcji w podzieloną
- Poprawka: klonowanie transakcji z wyników wyszukiwania działa
- Poprawka: suma subskrypcji nie wlicza już pełnej kwoty subskrypcji rocznych
- Bezpieczeństwo: nazwy ustawień ze znakami diakrytycznymi są teraz filtrowane

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.21)`,
    fr_FR: `Firefly III mis à jour vers la version 6.7.21.

- Nouveau : les graphiques du tableau de bord peuvent être masqués
- Correctif : la case de réinitialisation vide le formulaire après l’enregistrement d’un retrait
- Correctif : « revenir ici pour en créer une autre » ne transforme plus la transaction suivante en transaction scindée
- Correctif : le clonage d’une transaction depuis les résultats de recherche fonctionne
- Correctif : le total des abonnements ne compte plus le montant complet des abonnements annuels
- Sécurité : les noms de préférences contenant des caractères accentués sont désormais filtrés

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.21)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
