import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.15:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.15 and the Data Importer to 2.3.8.

- Fix: asset accounts can be sorted manually again
- Fix: the category page no longer shows blank
- Fix: the experimental In + Out view no longer shows 12 decimal places
- Fix: webhooks fire after an import batch
- Notification settings move to their own page
- Data Importer: CAMT files with multiple descriptions are merged properly again; this can create duplicates of transactions imported before, so review your next import

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.15)`,
    es_ES: `Firefly III actualizado a 6.7.15 y el Data Importer a 2.3.8.

- Corrección: las cuentas de activos se pueden volver a ordenar manualmente
- Corrección: la página de categorías ya no aparece en blanco
- Corrección: la vista experimental Ingresos + Gastos ya no muestra 12 decimales
- Corrección: los webhooks se activan tras un lote de importación
- La configuración de notificaciones pasa a una página propia
- Data Importer: los archivos CAMT con varias descripciones vuelven a combinarse correctamente; esto puede duplicar transacciones importadas anteriormente, revise su próxima importación

[Notas completas de la versión](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.15)`,
    de_DE: `Firefly III auf 6.7.15 und den Data Importer auf 2.3.8 aktualisiert.

- Behoben: Bestandskonten lassen sich wieder manuell sortieren
- Behoben: Die Kategorieseite bleibt nicht mehr leer
- Behoben: Die experimentelle Ansicht Ein + Aus zeigt keine 12 Nachkommastellen mehr
- Behoben: Webhooks werden nach einem Importvorgang ausgelöst
- Die Benachrichtigungseinstellungen haben eine eigene Seite
- Data Importer: CAMT-Dateien mit mehreren Beschreibungen werden wieder korrekt zusammengeführt; dadurch können zuvor importierte Buchungen doppelt angelegt werden, prüfen Sie Ihren nächsten Import

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.15)`,
    pl_PL: `Zaktualizowano Firefly III do wersji 6.7.15 i Data Importer do wersji 2.3.8.

- Poprawka: konta aktywów znów można sortować ręcznie
- Poprawka: strona kategorii nie jest już pusta
- Poprawka: eksperymentalny widok Wpływy + Wydatki nie pokazuje już 12 miejsc po przecinku
- Poprawka: webhooki są wywoływane po partii importu
- Ustawienia powiadomień mają własną stronę
- Data Importer: pliki CAMT z wieloma opisami znów są poprawnie scalane; może to zduplikować wcześniej zaimportowane transakcje, sprawdź swój następny import

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.15)`,
    fr_FR: `Firefly III mis à jour en 6.7.15 et le Data Importer en 2.3.8.

- Correctif : les comptes d'actifs peuvent de nouveau être triés manuellement
- Correctif : la page des catégories ne s'affiche plus vide
- Correctif : la vue expérimentale Entrées + Sorties n'affiche plus 12 décimales
- Correctif : les webhooks se déclenchent après un lot d'import
- Les paramètres de notification ont leur propre page
- Data Importer : les fichiers CAMT à plusieurs descriptions sont de nouveau fusionnés correctement ; cela peut dupliquer des transactions importées auparavant, vérifiez votre prochain import

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.15)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
