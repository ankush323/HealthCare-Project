import { LightningElement, track } from 'lwc';

export default class FirstComponent extends LightningElement {
    FullName='zero to Hero';
    title='Welcome To LWc';
    changHandler(event)
    {
        this.title=event.target.value;
    }
     @track address={
        city:"Malakpur",
        postcode:56576,
        country:"India"
    }
 
    trackHandler(event)
    {
      //this.address={...this.adddress,"city": event.target.value}
      this.address.city=event.target.value;
    }
    user=["Akush","pritesh","Ajay"]
    num1=10;
    num2=20;
    get firstuser()
    {
        return this.user[0];
    }
    get multiplication()
    {
        return this.num1*this.num2;
    }
}