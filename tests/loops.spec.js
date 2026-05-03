import {test,expect} from '@playwright/test';

//Simple code
test('Loop', async ({page}) => {
    for (let i=0; i<5; i++) {
        console.log(i);
    }
});

//with if condition
test('Loop with if condition', async ({page}) => {
    for (let i=0; i<5; i++) {
        if (i%2==0) {
            console.log(i);
        }
    }
}); 

//with break condition
test('Loop with break condition', async ({page}) => {
    for (let i=0; i<5; i++) {
        if (i==3) {
            console.log('Breaking the loop at i=3');
            break;
        }
    }
});

//with array
test('Loop with array', async ({page}) => {
    const arr = ['Java', 'Python', 'Javascript'];
    for (let i=0; i<arr.length; i++) {
        console.log(arr[i]);
    }   
});    