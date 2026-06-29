let gradeBook = [];

gradeBook.push(["Sara", 88])
gradeBook.push(["Ali", 95])
gradeBook.push(["Mona", 72])
gradeBook.push(["Omar", 60])

               

let highest = 0;

for(let i =0; i<gradeBook.length; i++){
    let name = gradeBook[i][0];
    let grade = gradeBook[i][1];
    
    if(grade > highest){
       highest = grade;
    }
    console.log("Student:"+ name + "| Grade :" + grade)
}
console.log("Top Grade:"+highest)