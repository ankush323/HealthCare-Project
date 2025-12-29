import Company from '@salesforce/schema/Lead.Company';
import { LightningElement } from 'lwc';

export default class HelloLopping extends LightningElement {
    carList=["Ford","Mahindra","Alto","merceds"]

    ceoList=[
        {
            id:1,
            company:'Google',
            name:'Sundar Pichai'
        },
        {
            id:2,
            company:'Apple',
            name:'Tim Cook'
        },
        {
            id:3,
            company:'Facebook',
            name:'ark Elliot Zuckerberg'
        },
        {
            id:4,
            company:'ChatGpt',
            name:'Sam Altman'

        }

    ]
}