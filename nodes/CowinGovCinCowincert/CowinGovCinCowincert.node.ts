import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { certificateDescription } from './resources/certificate';

export class CowinGovCinCowincert implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Cowin Gov Cin Cowincert',
                name: 'N8nDevCowinGovCinCowincert',
                icon: { light: 'file:./cowin-gov-cin-cowincert.svg', dark: 'file:./cowin-gov-cin-cowincert.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API to retrieve Co-WIN vaccination certificate.',
                defaults: { name: 'Cowin Gov Cin Cowincert' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevCowinGovCinCowincertApi',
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
			"options": [
				{
					"name": "Certificate",
					"value": "Certificate",
					"description": "Certificate api"
				}
			],
			"default": ""
		},
		...certificateDescription
                ],
        };
}
