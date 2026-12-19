import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.22:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.22.

- New: creating something from a group's "create new" button fills in the group name
- Fix: the expected subscriptions total no longer grows each time a column is sorted
- Fix: transaction links are cleared when the form resets after saving
- Fix: uncategorized income is no longer counted twice in the default financial report
- Fix: rules that change the amount of a reconciled transaction now clear its reconciled status
- Fix: date filters appear in the search conditions summary
- Security: fixes for cross-site scripting in search results and audit logs, and for input filtering in the rule engine and preferences

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.22)`,
    es_ES: `Firefly III actualizado a 6.7.22.

- Novedad: al crear algo desde el botón «crear nuevo» de un grupo, se rellena el nombre del grupo
- Corrección: el total previsto de suscripciones ya no aumenta cada vez que se ordena una columna
- Corrección: los vínculos de transacciones se borran cuando el formulario se restablece tras guardar
- Corrección: los ingresos sin categoría ya no se cuentan dos veces en el informe financiero predeterminado
- Corrección: las reglas que cambian el importe de una transacción conciliada ahora quitan su estado de conciliada
- Corrección: los filtros de fecha aparecen en el resumen de condiciones de búsqueda
- Seguridad: correcciones de cross-site scripting en los resultados de búsqueda y los registros de auditoría, y del filtrado de entradas en el motor de reglas y las preferencias

[Notas de la versión completas](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.22)`,
    de_DE: `Firefly III auf 6.7.22 aktualisiert.

- Neu: Beim Erstellen über die Schaltfläche „Neu erstellen“ einer Gruppe wird der Gruppenname vorausgefüllt
- Behoben: Die erwartete Summe der Abonnements wächst nicht mehr bei jedem Sortieren einer Spalte
- Behoben: Buchungsverknüpfungen werden geleert, wenn das Formular nach dem Speichern zurückgesetzt wird
- Behoben: Einnahmen ohne Kategorie werden im Standard-Finanzbericht nicht mehr doppelt gezählt
- Behoben: Regeln, die den Betrag einer abgeglichenen Buchung ändern, heben jetzt deren Abgleichstatus auf
- Behoben: Datumsfilter erscheinen in der Zusammenfassung der Suchbedingungen
- Sicherheit: Korrekturen gegen Cross-Site-Scripting in Suchergebnissen und Prüfprotokollen sowie an der Eingabefilterung in der Regel-Engine und den Einstellungen

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.22)`,
    pl_PL: `Zaktualizowano Firefly III do wersji 6.7.22.

- Nowość: tworzenie elementu przyciskiem „utwórz nowy” grupy uzupełnia nazwę grupy
- Poprawka: przewidywana suma subskrypcji nie rośnie już przy każdym sortowaniu kolumny
- Poprawka: powiązania transakcji są czyszczone, gdy formularz resetuje się po zapisaniu
- Poprawka: przychody bez kategorii nie są już liczone podwójnie w domyślnym raporcie finansowym
- Poprawka: reguły zmieniające kwotę uzgodnionej transakcji usuwają teraz jej status uzgodnienia
- Poprawka: filtry dat pojawiają się w podsumowaniu warunków wyszukiwania
- Bezpieczeństwo: poprawki cross-site scripting w wynikach wyszukiwania i dziennikach audytu oraz filtrowania danych w silniku reguł i ustawieniach

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.22)`,
    fr_FR: `Firefly III mis à jour vers la version 6.7.22.

- Nouveau : créer un élément depuis le bouton « créer » d’un groupe préremplit le nom du groupe
- Correctif : le total prévu des abonnements n’augmente plus à chaque tri d’une colonne
- Correctif : les liens de transaction sont effacés lorsque le formulaire se réinitialise après l’enregistrement
- Correctif : les revenus sans catégorie ne sont plus comptés deux fois dans le rapport financier par défaut
- Correctif : les règles qui modifient le montant d’une transaction rapprochée retirent désormais son statut rapproché
- Correctif : les filtres de date apparaissent dans le résumé des conditions de recherche
- Sécurité : corrections de failles cross-site scripting dans les résultats de recherche et les journaux d’audit, et du filtrage des saisies dans le moteur de règles et les préférences

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.22)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
