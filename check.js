let people = Number(prompt("Введите кол-во людей:"));
while(isNaN(people) || people <= 0){
    alert("Введите кол-во людей заново");
    people = Number(prompt("Введите кол-во людей заново"));
}
let sum = Number(prompt("Введите сумму чека:"));
while(isNaN(sum) || sum <= 0){
    alert("Введите сумму чека заново");
    sum = Number(prompt("Введите сумму чека:"));
}
let percent = Number(prompt("Введите процент чаевых:"));
while(isNaN(percent) || percent <= 0){
    alert("Введите процент чаевых заново");
    percent = Number(prompt("Введите процент чаевых:"));
}
percent = (sum * percent) / 100;
let check_per_person = (sum + percent)/people;
alert(`Чек на каждого человека равен: ${check_per_person}`);