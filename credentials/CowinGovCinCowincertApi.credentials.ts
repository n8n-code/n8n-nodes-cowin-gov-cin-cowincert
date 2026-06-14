import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class CowinGovCinCowincertApi implements ICredentialType {
        name = 'N8nDevCowinGovCinCowincertApi';

        displayName = 'Cowin Gov Cin Cowincert API';

        icon: Icon = { light: 'file:../nodes/CowinGovCinCowincert/cowin-gov-cin-cowincert.svg', dark: 'file:../nodes/CowinGovCinCowincert/cowin-gov-cin-cowincert.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://cowin.gov.cin/cert/external',
                        required: true,
                        placeholder: 'https://cowin.gov.cin/cert/external',
                        description: 'The base URL of your Cowin Gov Cin Cowincert API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
