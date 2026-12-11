import { primaryUrl } from '../primaryUrl'
import { sdk } from '../sdk'
import { createAdmin } from './createAdmin'
import { manageEnableBanking } from './manageEnableBanking'
import { manageSmtp } from './manageSmtp'
import { reissueImporterToken } from './reissueImporterToken'
import { resetAdminPassword } from './resetAdminPassword'
import { setTimeZone } from './setTimeZone'

export const actions = sdk.Actions.of()
  .addAction(createAdmin)
  .addAction(resetAdminPassword)
  .addAction(primaryUrl.action)
  .addAction(setTimeZone)
  .addAction(reissueImporterToken)
  .addAction(manageSmtp)
  .addAction(manageEnableBanking)
