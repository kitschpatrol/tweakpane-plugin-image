import { knipConfig } from '@kitschpatrol/knip-config'

export default knipConfig({
	entry: ['demo/index.html'],
	ignoreDependencies: [
		'stylelint-config-standard-scss', // Loaded through the shared Stylelint configuration factory.
	],
})
