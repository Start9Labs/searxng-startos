import { writeFile } from 'fs/promises'
import { sdk } from './sdk'
import { uiPort, valkeyPort, getCaddyfile } from './utils'
import { i18n } from './i18n'
import { settingsYaml } from './fileModels/settings.yml'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting SearXNG!'))

  // restart on settings changes
  await settingsYaml.read().const(effects)

  const valkeySub = sdk.SubContainer.of(
    effects,
    { imageId: 'valkey' },
    null,
    'valkey-sub',
  )

  const caddySub = sdk.SubContainer.of(
    effects,
    { imageId: 'caddy' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.main,
      subpath: 'caddy',
      mountpoint: '/data',
      readonly: false,
    }),
    'caddy-sub',
  )

  const searxngSub = sdk.SubContainer.of(
    effects,
    { imageId: 'searxng' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.main,
      subpath: null,
      mountpoint: '/etc/searxng',
      readonly: false,
    }),
    'searxng-sub',
  )

  // Write Caddyfile to Caddy container's root filesystem
  const caddyRootfs = await caddySub.rootfs
  await writeFile(`${caddyRootfs}/Caddyfile`, getCaddyfile())

  // Create empty limiter.toml for now to suppress SearXNG warning
  const searxngRootfs = await searxngSub.rootfs
  await writeFile(`${searxngRootfs}/etc/searxng/limiter.toml`, '')

  return sdk.Daemons.of(effects)
    .addDaemon('valkey', {
      subcontainer: valkeySub,
      exec: {
        command: [
          'valkey-server',
          '--save',
          ``,
          '--appendonly',
          `no`,
          '--bind',
          '127.0.0.1',
          '--port',
          `${valkeyPort}`,
        ],
      },
      ready: {
        display: null,
        fn: async (signal) => {
          const res = await valkeySub.exec(['valkey-cli', 'ping'], {
            abort: signal,
          })
          return res.stdout.toString().trim() === 'PONG'
            ? { message: '', result: 'success' }
            : { message: res.stdout.toString().trim(), result: 'failure' }
        },
      },
      requires: [],
    })
    .addDaemon('searxng', {
      subcontainer: searxngSub,
      exec: {
        cwd: '/usr/local/searxng',
        command: ['sh', '/usr/local/searxng/entrypoint.sh'],
        env: {
          PYTHONWARNINGS: 'ignore::DeprecationWarning',
        },
      },
      ready: {
        display: i18n('Web Interface'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, 8080, {
            successMessage: i18n('The web interface is ready'),
            errorMessage: i18n('The web interface is not ready'),
          }),
      },
      requires: ['valkey'],
    })
    .addDaemon('caddy', {
      subcontainer: caddySub,
      exec: {
        command: ['caddy', 'run', '--config', '/Caddyfile'],
        env: {
          HOME: '/root',
        },
      },
      ready: {
        display: null,
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, {
            successMessage: i18n('Caddy is ready'),
            errorMessage: i18n('Caddy is not ready'),
          }),
      },
      requires: ['searxng'],
    })
})
