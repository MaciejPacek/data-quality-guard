import { LightningElement, wire } from 'lwc';
import { getListUi } from 'lightning/uiListApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';

const COLUMNS = [
    {
        label: 'Nazwa',
        fieldName: 'link',
        type: 'url',
        typeAttributes: {
            label: { fieldName: 'Name' },
            target: '_blank'
        }
    },
    { label: 'Typ', fieldName: 'Type' },
    { label: 'Telefon', fieldName: 'Phone' }
];

export default class AccountListTab extends LightningElement {
    columns = COLUMNS;
    accounts;
    error;

    @wire(getListUi, {
        objectApiName: ACCOUNT_OBJECT,
        listViewApiName: 'AllAccounts'
    })
    wiredAccounts({ data, error }) {
        if (data) {
            this.accounts = data.records.records.map(record => ({
                Id: record.id,
                Name: record.fields.Name.value,
                Type: record.fields.Type?.value,
                Phone: record.fields.Phone?.value,
                link: '/' + record.id
            }));
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.accounts = undefined;
        }
    }
}
