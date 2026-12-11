import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.17:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.17 and the Data Importer to 2.3.12.

- New: expense and revenue accounts can be marked as payment processors, making imports easier
- Fix: "left to spend" is calculated correctly for annual budgets
- Fix: the login page loads again when it failed with a missing route error
- Data Importer: fixed swapped source and destination accounts when importing incoming Enable Banking transfers between your own accounts, and fixed a crash during CSV conversion
- Security: fixed session handling issues, race conditions, and cases where multi-factor authentication was not required for accounts that had enabled it

Release notes: [Firefly III 6.7.16](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.16) · [Firefly III 6.7.17](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17) · [Data Importer 2.3.12](https://github.com/firefly-iii/data-importer/releases/tag/v2.3.12)`,
    es_ES: `Firefly III actualizado a 6.7.17 y el Data Importer a 2.3.12.

- Nuevo: las cuentas de gastos e ingresos pueden marcarse como procesadores de pago, lo que facilita las importaciones
- Corrección: el «disponible para gastar» se calcula correctamente en presupuestos anuales
- Corrección: la página de inicio de sesión vuelve a cargar cuando fallaba con un error de ruta inexistente
- Data Importer: se corrigieron la inversión del origen y el destino al importar transferencias entrantes entre cuentas propias mediante Enable Banking y un fallo al convertir archivos CSV
- Seguridad: se corrigieron problemas de sesión, condiciones de carrera y casos en los que no se exigía la autenticación multifactor en cuentas que la tenían activada

Notas de versión: [Firefly III 6.7.16](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.16) · [Firefly III 6.7.17](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17) · [Data Importer 2.3.12](https://github.com/firefly-iii/data-importer/releases/tag/v2.3.12)`,
    de_DE: `Firefly III auf 6.7.17 und den Data Importer auf 2.3.12 aktualisiert.

- Neu: Ausgaben- und Einnahmenkonten lassen sich als Zahlungsdienstleister markieren, was Importe erleichtert
- Behoben: „Noch verfügbar“ wird bei Jahresbudgets korrekt berechnet
- Behoben: Die Anmeldeseite lädt wieder, wenn sie mit einem Fehler wegen einer fehlenden Route scheiterte
- Data Importer: vertauschte Quell- und Zielkonten bei eingehenden Umbuchungen zwischen eigenen Konten über Enable Banking und einen Absturz bei der CSV-Konvertierung behoben
- Sicherheit: Fehler bei der Sitzungsverwaltung, Race Conditions und Fälle behoben, in denen die Mehr-Faktor-Authentifizierung trotz Aktivierung nicht verlangt wurde

Versionshinweise: [Firefly III 6.7.16](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.16) · [Firefly III 6.7.17](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17) · [Data Importer 2.3.12](https://github.com/firefly-iii/data-importer/releases/tag/v2.3.12)`,
    pl_PL: `Zaktualizowano Firefly III do 6.7.17 i Data Importer do 2.3.12.

- Nowość: konta wydatków i przychodów można oznaczyć jako operatorów płatności, co ułatwia importowanie
- Poprawka: kwota „pozostało do wydania” jest poprawnie obliczana dla budżetów rocznych
- Poprawka: strona logowania znów się ładuje, gdy kończyła się błędem brakującej trasy
- Data Importer: naprawiono błąd zamiany konta źródłowego z docelowym przy imporcie przelewów przychodzących między własnymi kontami przez Enable Banking oraz awarię przy konwersji plików CSV
- Bezpieczeństwo: naprawiono błędy obsługi sesji, warunki wyścigu oraz przypadki pomijania uwierzytelniania wieloskładnikowego na kontach, na których je włączono

Informacje o wydaniu: [Firefly III 6.7.16](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.16) · [Firefly III 6.7.17](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17) · [Data Importer 2.3.12](https://github.com/firefly-iii/data-importer/releases/tag/v2.3.12)`,
    fr_FR: `Mise à jour de Firefly III vers 6.7.17 et du Data Importer vers 2.3.12.

- Nouveau : les comptes de dépenses et de revenus peuvent être marqués comme processeurs de paiement, ce qui facilite les importations
- Correctif : le « reste à dépenser » est calculé correctement pour les budgets annuels
- Correctif : la page de connexion se charge à nouveau lorsqu’elle échouait avec une erreur de route manquante
- Data Importer : correction de l’inversion des comptes source et destination lors de l’import de virements entrants entre vos propres comptes via Enable Banking et d’un plantage lors de la conversion de fichiers CSV
- Sécurité : correction de problèmes de gestion des sessions, de conditions de concurrence et de cas où l’authentification multifacteur n’était pas exigée alors qu’elle était activée

Notes de version : [Firefly III 6.7.16](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.16) · [Firefly III 6.7.17](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17) · [Data Importer 2.3.12](https://github.com/firefly-iii/data-importer/releases/tag/v2.3.12)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
