import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.14:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.14 and the Data Importer to 2.3.7.

- Fix: renaming a financial administration no longer fails
- Fix: the "left to spend" widget counts budgets in every currency
- Fix: querying a tag with no current transactions through the API no longer returns every past transaction
- Data Importer: many fixes for Enable Banking, SimpleFIN, Akahu and CAMT imports, including Enable Banking withdrawals imported as deposits
- Data Importer: changes to how imported data is handled can create duplicates of transactions imported before; review your next import
- Security: the Data Importer fixes unescaped data and URL parsing issues

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.14)`,
    es_ES: `Firefly III actualizado a 6.7.14 y el Data Importer a 2.3.7.

- Corrección: cambiar el nombre de una administración financiera ya no falla
- Corrección: el widget "disponible para gastar" tiene en cuenta los presupuestos en todas las monedas
- Corrección: consultar por la API una etiqueta sin transacciones actuales ya no devuelve todas las transacciones pasadas
- Data Importer: muchas correcciones para importaciones de Enable Banking, SimpleFIN, Akahu y CAMT, entre ellas retiros de Enable Banking importados como depósitos
- Data Importer: los cambios en el tratamiento de los datos importados pueden duplicar transacciones importadas anteriormente; revise su próxima importación
- Seguridad: el Data Importer corrige datos sin escapar y problemas de análisis de URL

[Notas completas de la versión](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.14)`,
    de_DE: `Firefly III auf 6.7.14 und den Data Importer auf 2.3.7 aktualisiert.

- Behoben: Das Umbenennen einer Finanzverwaltung schlägt nicht mehr fehl
- Behoben: Das Widget „Verbleibend zum Ausgeben" berücksichtigt Budgets in allen Währungen
- Behoben: Eine API-Abfrage eines Tags ohne aktuelle Buchungen liefert nicht mehr alle vergangenen Buchungen
- Data Importer: viele Korrekturen für Importe aus Enable Banking, SimpleFIN, Akahu und CAMT, darunter Enable-Banking-Abbuchungen, die als Einzahlungen importiert wurden
- Data Importer: Änderungen an der Verarbeitung importierter Daten können zuvor importierte Buchungen doppelt anlegen; prüfen Sie Ihren nächsten Import
- Sicherheit: Der Data Importer behebt nicht maskierte Daten und Probleme beim Parsen von URLs

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.14)`,
    pl_PL: `Zaktualizowano Firefly III do wersji 6.7.14 i Data Importer do wersji 2.3.7.

- Poprawka: zmiana nazwy administracji finansowej już nie kończy się błędem
- Poprawka: widżet „pozostało do wydania" uwzględnia budżety we wszystkich walutach
- Poprawka: zapytanie API o tag bez bieżących transakcji nie zwraca już wszystkich przeszłych transakcji
- Data Importer: wiele poprawek importu z Enable Banking, SimpleFIN, Akahu i CAMT, w tym wypłat z Enable Banking importowanych jako wpłaty
- Data Importer: zmiany w przetwarzaniu importowanych danych mogą zduplikować wcześniej zaimportowane transakcje; sprawdź swój następny import
- Bezpieczeństwo: Data Importer poprawia nieescapowane dane i problemy z parsowaniem adresów URL

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.14)`,
    fr_FR: `Firefly III mis à jour en 6.7.14 et le Data Importer en 2.3.7.

- Correctif : renommer une administration financière n'échoue plus
- Correctif : le widget « reste à dépenser » prend en compte les budgets dans toutes les devises
- Correctif : interroger par l'API une étiquette sans transaction actuelle ne renvoie plus toutes les transactions passées
- Data Importer : de nombreux correctifs pour les imports Enable Banking, SimpleFIN, Akahu et CAMT, dont des retraits Enable Banking importés comme dépôts
- Data Importer : des changements dans le traitement des données importées peuvent dupliquer des transactions importées auparavant ; vérifiez votre prochain import
- Sécurité : le Data Importer corrige des données non échappées et des problèmes d'analyse d'URL

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.14)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
