import { LightningElement } from 'lwc';

export default class QuizApp extends LightningElement {
selected={}
    myQuestion=[
    {
          id:'question1',
          question:'which of the following is not a template loop?',
          Answers:{
            a:"for:Each",
            b:"If:true",
            c:"Map Loop"
               },

        correctAnswer:"c"
    },
    {
        id:'question2',
        question:'which of the file is invalid in lwc?',
        Answers:{
          a:".svc",
          b:".apex",
          c:".js"
             },

      correctAnswer:"b"
  },
  {
    id:'question1',
    question:'which of the following is not a template directive?',
    Answers:{
      a:"for:Each",
      b:"If:true",
      c:"@track"
         },
   correctAnswer:"c"
},
    
]
changeHandler(event)
{
    console.log("name",event.target.name)
    console.log("value",event.target.value)
    const {name,value}=event.target
    this.selected={...this.selected,[name]:value}
}
submit()
{
}
reset()
{
}
}