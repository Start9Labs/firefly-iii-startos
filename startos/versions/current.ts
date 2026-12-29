import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.7.25:0',
  releaseNotes: {
    en_US: `Updated Firefly III to 6.7.25.

- New: the reports page has a new account selector that follows your account groups
- Fix: asset accounts appear in the correct order on the dashboard
- Fix: the total balance of grouped asset accounts is correct
- Security: two-factor backup codes are deleted when two-factor authentication is disabled
- Security: safer handling of transaction dates in rules

[Full release notes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.25)`,
    es_ES: `Firefly III actualizado a 6.7.25.

- Novedad: la página de informes tiene un nuevo selector de cuentas que sigue sus grupos de cuentas
- Corrección: las cuentas de activos aparecen en el orden correcto en el panel
- Corrección: el saldo total de las cuentas de activos agrupadas es correcto
- Seguridad: los códigos de respaldo de dos factores se eliminan al desactivar la autenticación de dos factores
- Seguridad: tratamiento más seguro de las fechas de las transacciones en las reglas

[Notas de la versión completas](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.25)`,
    de_DE: `Firefly III auf 6.7.25 aktualisiert.

- Neu: Die Berichtsseite hat eine neue Kontoauswahl, die Ihren Kontogruppen folgt
- Behoben: Bestandskonten erscheinen auf dem Dashboard in der richtigen Reihenfolge
- Behoben: Der Gesamtsaldo gruppierter Bestandskonten stimmt
- Sicherheit: Zwei-Faktor-Backup-Codes werden gelöscht, wenn die Zwei-Faktor-Authentifizierung deaktiviert wird
- Sicherheit: sicherere Verarbeitung von Datumsangaben der Buchungen in Regeln

[Vollständige Versionshinweise](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.25)`,
    pl_PL: `Zaktualizowano Firefly III do wersji 6.7.25.

- Nowość: strona raportów ma nowy selektor kont zgodny z grupami kont
- Poprawka: konta aktywów są wyświetlane na pulpicie we właściwej kolejności
- Poprawka: łączne saldo zgrupowanych kont aktywów jest prawidłowe
- Bezpieczeństwo: kody zapasowe są usuwane po wyłączeniu uwierzytelniania dwuskładnikowego
- Bezpieczeństwo: bezpieczniejsza obsługa dat transakcji w regułach

[Pełne informacje o wydaniu](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.25)`,
    fr_FR: `Firefly III mis à jour vers la version 6.7.25.

- Nouveau : la page des rapports propose un nouveau sélecteur de comptes qui suit vos groupes de comptes
- Correctif : les comptes d’actifs s’affichent dans le bon ordre sur le tableau de bord
- Correctif : le solde total des comptes d’actifs groupés est correct
- Sécurité : les codes de secours à deux facteurs sont supprimés lorsque l’authentification à deux facteurs est désactivée
- Sécurité : traitement plus sûr des dates de transaction dans les règles

[Notes de version complètes](https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.25)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
