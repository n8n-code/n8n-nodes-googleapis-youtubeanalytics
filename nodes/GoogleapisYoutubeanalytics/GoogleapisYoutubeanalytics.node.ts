import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class GoogleapisYoutubeanalytics implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Youtubeanalytics',
		name: 'N8nDevGoogleapisYoutubeanalytics',
		icon: { light: 'file:./googleapis-youtubeanalytics.png', dark: 'file:./googleapis-youtubeanalytics.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Fetches YouTube Analytics data.',
		defaults: { name: 'Googleapis Youtubeanalytics' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisYoutubeanalyticsApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
		],
	};
}
