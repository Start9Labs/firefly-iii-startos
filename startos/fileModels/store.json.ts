import { FileHelper, smtpShape, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { defaultTimeZone } from '../utils'

const shape = z.looseObject({
  appKey: z.string().catch(''),
  cronToken: z.string().catch(''),
  primaryUrl: z.string().catch(''),
  timeZone: z.string().catch(defaultTimeZone),
  adminEmail: z.string().optional().catch(undefined),
  importerToken: z.string().optional().catch(undefined),
  smtp: smtpShape,
  enableBanking: z
    .looseObject({
      appId: z.string().catch(''),
      privateKey: z.string().catch(''),
    })
    .optional()
    .catch(undefined),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.startos, subpath: './store.json' },
  shape,
)
