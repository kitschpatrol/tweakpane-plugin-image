import type { TpPlugin } from 'tweakpane'
import { TweakpaneImagePlugin } from './plugin'
import pluginCss from './styles/plugin.scss?inline'

export const id = 'input-image'

// Removing the annotation leads unicorn/prefer-export-from to re-export the ?inline module,
// which splits the styles into a separate chunk that the bundled builds would import.
// eslint-disable-next-line ts/no-unnecessary-type-annotations
export const css: string = pluginCss

export const plugins: TpPlugin[] = [TweakpaneImagePlugin]

export type { ImageResolvable } from './model'
export type { PluginInputParams } from './plugin'
export { cloneImage, loadImage } from './utils'
