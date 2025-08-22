interface quizData{
    question:string;
    options:string[];
    RESULT?:string[];
    answerIndex:number;
}


const quizData: quizData[] = [
    {
        question:'Question 1',
        options:['select 1','select 2', 'select 3','select 4'],
        answerIndex: 0
    },{
        question:'Question 2',
        options:['select 1','select 2', 'select 3','select 4'],
        answerIndex: 1
    },{
        question:'Question 3',
        options:['select 1','select 2', 'select 3','select 4'],
        answerIndex: 2
    },{
        question:'Question 4',
        options:['select 1','select 2', 'select 3','select 4'],
        answerIndex: 3
    },{
        question:'Question 5',
        options:['select 1','select 2', 'select 3','select 4'],
        answerIndex: 2
    }
];

export default quizData