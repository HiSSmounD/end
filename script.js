const studentForm = document.getElementById('student-form');
const totalStudentsSpan = document.getElementById('total-students');
const totalScoreSpan = document.getElementById('total-score');
const averageScoreSpan = document.getElementById('average-score');

let students = [];

	document.write("<p>"+"</p>");
	let val = 4.7;
	document.write(" Работа Math ");
	document.write("<p>"+"</p>");
	document.write(" val = " + Math.abs(val))
	document.write("<p>"+"</p>");
	document.write(" рандомное число "+Math.random());
	document.write("<p>"+"</p>");
	document.write(" максимальное число из 10 30 21 ---"+Math.max(10,21,30));
	document.write("<p>"+"</p>");
	document.write("<p>"+"</p>");
	
	let str = " шашлындос ";
	document.write(" Работа String ");
	document.write("<p>"+"</p>");
	document.write("длинна строки str = "+str.length);
	document.write("<p>"+"</p>");
	let newstr = str.replace(" шашлындос ", " планета ");
	document.write("изменение строки str на новую = "+newstr);


        function handleMenuChange() {

            const selectElement = document.getElementById('menu');
            const selectedValue = selectElement.value;
            const outputElement = document.getElementById('output');

            switch (selectedValue) {
                case 'option1':
                    outputElement.textContent = 'Это небольшие пауки, имеющие разнообразные рисунки и цвета. Некоторые иметируют муавьев, жуков, и ложноскорпионов.';
                    break;
                case 'option2':
                    outputElement.textContent = 'Крупные махнатые пауки. Могут охотиться на лягушек, мелких птиц, ящериц.';
                    break;
                case 'option3':
                    outputElement.textContent = 'Это одни из представителей паукообразных. В отряде около 50 тысяч видов. У них 8 лап и глаз.';
                    break;
                default:
                    outputElement.textContent = 'Выберите действительный пункт из меню.';
                    break;
            }
        }

studentForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const studentNameInput = document.getElementById('name');
    const studentScoreInput = document.getElementById('score');

    const student = {
        name: studentNameInput.value,
        score: parseInt(studentScoreInput.value)
    };


    students.push(student);


    updateStatistics();


    studentNameInput.value = '';
    studentScoreInput.value = '';
});

function updateStatistics() {
    let totalScore = 0;
    for (let i = 0; i < students.length; i++) {
        totalScore += students[i].score;
    }

    const totalStudents = students.length;
    const averageScore = totalStudents > 0 ? totalScore / totalStudents : 0;

    totalStudentsSpan.textContent = totalStudents;
    totalScoreSpan.textContent = totalScore;
    averageScoreSpan.textContent = averageScore.toFixed(2);
}


updateStatistics();