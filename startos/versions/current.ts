import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.24:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.24.

- New: choose which charts and items appear on the dashboard
- Fix: the date and time field stays editable after removing the first split of a transaction
- Fix: optional transaction fields that already hold a value stay visible when disabled in preferences
- Fix: the recurring transaction calendar preview shows the correct first date when repetitions are limited
- Fix: previous and next year ranges are correct in the yearly view
- Fix: changing the date range works after paging through an account's transactions
- Fix: no more empty "Ungrouped" group on pages that support grouping
- Security: fixes to two-factor code validation and webhook timeouts

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.24)`,
    es_ES: `Firefly III actualizado a 6.7.24.

- Novedad: elija qué gráficos y elementos aparecen en el panel
- Corrección: el campo de fecha y hora sigue siendo editable tras eliminar la primera división de una transacción
- Corrección: los campos opcionales de una transacción que ya tienen un valor siguen visibles aunque estén desactivados en las preferencias
- Corrección: la vista previa del calendario de transacciones recurrentes muestra la primera fecha correcta cuando se limitan las repeticiones
- Corrección: los intervalos del año anterior y siguiente son correctos en la vista anual
- Corrección: cambiar el intervalo de fechas funciona tras pasar de página en las transacciones de una cuenta
- Corrección: ya no aparece un grupo «Sin agrupar» vacío en las páginas que admiten agrupación
- Seguridad: correcciones en la validación de códigos de dos factores y en los tiempos de espera de los webhooks

[Notas de la versión completas](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.24)`,
    de_DE: `Firefly III auf 6.7.24 aktualisiert.

- Neu: Auswahl, welche Diagramme und Elemente auf dem Dashboard erscheinen
- Behoben: Das Feld für Datum und Uhrzeit bleibt bearbeitbar, nachdem die erste Teilbuchung entfernt wurde
- Behoben: Optionale Buchungsfelder, die bereits einen Wert enthalten, bleiben sichtbar, auch wenn sie in den Einstellungen deaktiviert sind
- Behoben: Die Kalendervorschau wiederkehrender Buchungen zeigt bei begrenzten Wiederholungen das richtige erste Datum
- Behoben: Die Zeiträume für das vorherige und nächste Jahr stimmen in der Jahresansicht
- Behoben: Der Zeitraum lässt sich auch nach dem Blättern durch die Buchungen eines Kontos ändern
- Behoben: keine leere Gruppe „Nicht gruppiert“ mehr auf Seiten mit Gruppierung
- Sicherheit: Korrekturen bei der Prüfung von Zwei-Faktor-Codes und bei Webhook-Zeitlimits

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.24)`,
    pl_PL: `Zaktualizowano Firefly III do wersji 6.7.24.

- Nowość: możliwość wyboru wykresów i elementów widocznych na pulpicie
- Poprawka: pole daty i godziny pozostaje edytowalne po usunięciu pierwszej części podzielonej transakcji
- Poprawka: opcjonalne pola transakcji, które mają już wartość, pozostają widoczne mimo wyłączenia w preferencjach
- Poprawka: podgląd kalendarza transakcji cyklicznych pokazuje właściwą pierwszą datę przy ograniczonej liczbie powtórzeń
- Poprawka: zakresy poprzedniego i następnego roku są prawidłowe w widoku rocznym
- Poprawka: zmiana zakresu dat działa po przejściu na kolejne strony transakcji konta
- Poprawka: na stronach z grupowaniem nie pojawia się już pusta grupa „Niezgrupowane”
- Bezpieczeństwo: poprawki weryfikacji kodów dwuskładnikowych i limitów czasu webhooków

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.24)`,
    fr_FR: `Firefly III mis à jour vers la version 6.7.24.

- Nouveau : choisissez les graphiques et éléments affichés sur le tableau de bord
- Correctif : le champ de date et heure reste modifiable après la suppression de la première ventilation d’une transaction
- Correctif : les champs facultatifs d’une transaction déjà remplis restent visibles même s’ils sont désactivés dans les préférences
- Correctif : l’aperçu du calendrier des transactions récurrentes affiche la bonne première date lorsque les répétitions sont limitées
- Correctif : les périodes de l’année précédente et suivante sont correctes dans la vue annuelle
- Correctif : le changement de période fonctionne après avoir parcouru les pages de transactions d’un compte
- Correctif : plus de groupe « Non groupé » vide sur les pages prenant en charge le regroupement
- Sécurité : corrections de la validation des codes à deux facteurs et des délais d’expiration des webhooks

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.24)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
