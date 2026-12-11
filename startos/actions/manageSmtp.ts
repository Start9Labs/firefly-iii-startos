import { smtpPrefill } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { optionalTextPrefill } from '../utils'

const { InputSpec } = sdk

export const inputSpec = InputSpec.of({
  smtp: sdk.inputSpecConstants.smtpInputSpec,
})

export const manageSmtp = sdk.Action.withInput(
  // id
  'manage-smtp',

  // metadata
  async ({ effects }) => ({
    name: i18n('Configure SMTP'),
    description: i18n(
      'Add SMTP credentials so Firefly III can send bill reminders, password resets and error reports.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  // form input specification
  inputSpec,

  // optionally pre-fill the input form
  async () => {
    const smtp = await storeJson.read((s) => s.smtp).once()
    if (smtp?.selection === 'system') {
      smtp.value.customFrom = optionalTextPrefill(smtp.value.customFrom)
    } else if (smtp?.selection === 'custom') {
      const credentials = smtp.value.provider.value
      credentials.password = optionalTextPrefill(credentials.password)
    }
    return { smtp: smtpPrefill(smtp) }
  },

  // the execution function
  async ({ effects, input }) =>
    storeJson.update(effects, (s) => s && { ...s, smtp: input.smtp }),
)
