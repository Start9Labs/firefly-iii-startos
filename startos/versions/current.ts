import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.18:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.18.

- Security: fixes a flaw in the rule engine that could allow access to the underlying system, and fixes issues in user registration and validation
- Fix: the "Left to spend" widget subtracts foreign-currency expenses again
- Fix: mass delete from a transaction page no longer leads to a "not found" page
- Fix: "Return here after updating" combined with "Store as new transaction" no longer clears the form

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.18)`,
    es_ES: `Firefly III actualizado a 6.7.18.

- Seguridad: corrige un fallo en el motor de reglas que podía permitir el acceso al sistema subyacente, y corrige problemas en el registro y la validación de usuarios
- Corrección: el widget «Disponible para gastar» vuelve a restar los gastos en moneda extranjera
- Corrección: el borrado masivo desde la página de una transacción ya no lleva a una página «no encontrada»
- Corrección: «Volver aquí tras actualizar» combinado con «Guardar como nueva transacción» ya no vacía el formulario

[Notas de la versión completas](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.18)`,
    de_DE: `Firefly III auf 6.7.18 aktualisiert.

- Sicherheit: behebt eine Schwachstelle in der Regel-Engine, die Zugriff auf das zugrunde liegende System ermöglichen konnte, sowie Probleme bei der Benutzerregistrierung und -validierung
- Behoben: Das Widget „Noch auszugeben“ zieht Ausgaben in Fremdwährung wieder ab
- Behoben: Massenlöschen von einer Transaktionsseite führt nicht mehr zu einer „Nicht gefunden“-Seite
- Behoben: „Nach dem Aktualisieren hierher zurückkehren“ zusammen mit „Als neue Transaktion speichern“ leert das Formular nicht mehr

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.18)`,
    pl_PL: `Zaktualizowano Firefly III do wersji 6.7.18.

- Bezpieczeństwo: naprawia lukę w silniku reguł, która mogła umożliwić dostęp do systemu, oraz problemy z rejestracją i weryfikacją użytkowników
- Poprawka: widżet „Pozostało do wydania” znów odejmuje wydatki w walutach obcych
- Poprawka: masowe usuwanie ze strony transakcji nie prowadzi już do strony „nie znaleziono”
- Poprawka: „Wróć tutaj po aktualizacji” w połączeniu z „Zapisz jako nową transakcję” nie czyści już formularza

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.18)`,
    fr_FR: `Firefly III mis à jour vers la version 6.7.18.

- Sécurité : corrige une faille du moteur de règles qui pouvait permettre d’accéder au système sous-jacent, ainsi que des problèmes d’inscription et de validation des utilisateurs
- Correctif : le widget « Reste à dépenser » déduit de nouveau les dépenses en devise étrangère
- Correctif : la suppression en masse depuis la page d’une transaction ne mène plus à une page « introuvable »
- Correctif : « Revenir ici après la mise à jour » combiné à « Enregistrer comme nouvelle transaction » ne vide plus le formulaire

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.18)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
