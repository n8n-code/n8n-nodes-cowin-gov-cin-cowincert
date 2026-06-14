import type { INodeProperties } from 'n8n-workflow';

export const certificateDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Certificate"
					]
				}
			},
			"options": [
				{
					"name": "Get Certificate PDF",
					"value": "Get Certificate PDF",
					"action": "Download the certificate in pdf format",
					"description": "Download the certificate in pdf format",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/pdf/certificate"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /pdf/certificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Certificate"
					],
					"operation": [
						"Get Certificate PDF"
					]
				}
			}
		},
		{
			"displayName": "Beneficiary ID",
			"name": "beneficiaryId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "beneficiaryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Certificate"
					],
					"operation": [
						"Get Certificate PDF"
					]
				}
			}
		},
		{
			"displayName": "Mobile",
			"name": "mobile",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "mobile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Certificate"
					],
					"operation": [
						"Get Certificate PDF"
					]
				}
			}
		},
];
