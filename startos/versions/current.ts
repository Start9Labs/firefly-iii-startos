import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.17:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.17 and the Data Importer to 2.3.12.

- New: expense and revenue accounts can be marked as payment processors, making imports easier
- Fix: "left to spend" is calculated correctly for annual budgets
- Fix: the login page loads again when it failed with a missing route error
- Security: fixes for session handling and race conditions, and multi-factor authentication is now always enforced

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17)`,
    es_ES: `Firefly III actualizado a 6.7.17 y el Data Importer a 2.3.12.

- Nuevo: las cuentas de gastos e ingresos pueden marcarse como procesadores de pago, lo que facilita las importaciones
- Corrección: el «disponible para gastar» se calcula correctamente en presupuestos anuales
- Corrección: la página de inicio de sesión vuelve a cargar cuando fallaba con un error de ruta inexistente
- Seguridad: correcciones en el manejo de sesiones y condiciones de carrera, y la autenticación multifactor se aplica siempre

[Notas completas](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17)`,
    de_DE: `Firefly III auf 6.7.17 und den Data Importer auf 2.3.12 aktualisiert.

- Neu: Ausgaben- und Einnahmenkonten lassen sich als Zahlungsdienstleister markieren, was Importe erleichtert
- Behoben: „Noch verfügbar“ wird bei Jahresbudgets korrekt berechnet
- Behoben: Die Anmeldeseite lädt wieder, wenn sie mit einem Fehler wegen einer fehlenden Route scheiterte
- Sicherheit: Korrekturen bei der Sitzungsverwaltung und bei Race Conditions; die Mehr-Faktor-Authentifizierung wird jetzt immer durchgesetzt

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17)`,
    pl_PL: `Zaktualizowano Firefly III do 6.7.17 i Data Importer do 2.3.12.

- Nowość: konta wydatków i przychodów można oznaczyć jako operatorów płatności, co ułatwia importowanie
- Poprawka: kwota „pozostało do wydania” jest poprawnie obliczana dla budżetów rocznych
- Poprawka: strona logowania znów się ładuje, gdy kończyła się błędem brakującej trasy
- Bezpieczeństwo: poprawki obsługi sesji i wyścigów, a uwierzytelnianie wieloskładnikowe jest teraz zawsze wymuszane

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17)`,
    fr_FR: `Mise à jour de Firefly III vers 6.7.17 et du Data Importer vers 2.3.12.

- Nouveau : les comptes de dépenses et de revenus peuvent être marqués comme processeurs de paiement, ce qui facilite les importations
- Correctif : le « reste à dépenser » est calculé correctement pour les budgets annuels
- Correctif : la page de connexion se charge à nouveau lorsqu’elle échouait avec une erreur de route manquante
- Sécurité : corrections de la gestion des sessions et de conditions de concurrence ; l’authentification multifacteur est désormais toujours appliquée

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
