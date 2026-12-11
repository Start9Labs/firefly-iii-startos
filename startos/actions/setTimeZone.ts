import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { defaultTimeZone } from '../utils'

const { InputSpec, Value } = sdk

const timeZones = [defaultTimeZone, ...Intl.supportedValuesOf('timeZone')]

export const inputSpec = InputSpec.of({
  timeZone: Value.select({
    name: i18n('Time Zone'),
    description: i18n(
      'Firefly III and the Data Importer use this zone for dates and for when scheduled tasks count a new day.',
    ),
    default: defaultTimeZone,
    values: Object.fromEntries(timeZones.map((zone) => [zone, zone])),
  }),
})

export const setTimeZone = sdk.Action.withInput(
  // id
  'set-time-zone',

  // metadata
  async ({ effects }) => ({
    name: i18n('Set Time Zone'),
    description: i18n(
      'Choose the time zone Firefly III runs in. It applies to every account; Firefly III and the Data Importer restart to use it.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  // form input specification
  inputSpec,

  // optionally pre-fill the input form
  async ({ effects }) => ({
    timeZone: (await storeJson.read((s) => s.timeZone).once()) ?? undefined,
  }),

  // the execution function
  async ({ effects, input }) => {
    await storeJson.merge(effects, { timeZone: input.timeZone })
  },
)
