//Q1 変数
let Nickname = 'トダ';
let Age = 24;

console.log('私のニックネームは'+ Nickname + 'です。年齢は' + Age  + '歳です。' );


//Q2 配列
let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];
let templatelanguages = `私の好きな言語は${languages[0]}です。
次は${languages[3]}を勉強してみたいです。`;

console.log(templatelanguages);


//Q3 オブジェクト
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};

console.log(user.age);

//Q7メソッド　プロパティbirthdayを追加
user.birthday = '2000-09-27';
//Q7メソッド　sayHelloを追加
user.sayHello = function() {
    console.log('Hello!');
}

user.sayHello();



//Q4 配列×オブジェクト
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log(playerList[1].favorites[1]);

//Q5　四則演算(Q4で定義した変数playerList使用)
let totalAge = 0;

for(let i =0; i < playerList.length; i++) {
    totalAge += playerList[i].age; //各プレイヤーの年齢を足していく
}
let averageAge = totalAge / playerList.length; //要素数で割る
console.log(averageAge);


//Q6 関数
function sayHello() {
    console.log('Hello');
}
sayHello();

let sayWorld = function() {
    console.log('World');
};
sayWorld();

//Q8 引数
let calc = {};

//足し算
calc.add = function(x,y) {
    console.log(x + y);
};
calc.add(3,4);

//引き算
calc.subtract = function(x,y) {
    console.log(x - y);
};
calc.subtract(15,5);

//掛け算
calc.multply = function(x,y) {
    console.log(x * y);
};
calc.multply(7,7);

//割り算
calc.divide = function(x,y) {
    console.log(x / y);
};
calc.divide(60,12);


//Q9　返り値
function remainder(x,y) {
    return x % y;
}
let result = remainder(5,3);
console.log('5を3で割った余りは' + result + 'です。');


//Q10 スコープ(有効範囲)

//スコープは「変数が使える範囲」を決めるルール
// let x = 1 はfoo()の中でだけ有効なローカル変数
//どこからでも参照できる変数はグローバル変数、関数内でしか参照できない変数はローカル変数
// console.log(x);は関数の外なのでxは定義されていないとされる。

/*
理由：変数Xは関数fooのスコープの中で定義されているローカル変数の為、
関数の外からXを参照することができすにエラーとなる。
*/



//Q1 標準組み込みオブジェクト
let randomNumber = Math.floor(Math.random() * 10);
console.log(randomNumber);


//Q2-Q1 コールバック関数
setTimeout(function() {
    console.log('Hello World!');
},3000);

//Q2-Q2
function printName(firstName, formatter) {
  console.log(formatter(firstName));
}
const addIntro = (name) => '私の名前は' + name + 'です。';
printName('戸田', addIntro);


//Q3 if
let num = 55;
if(num > 0) {
    console.log('num is greater than 0');
} else if(num < 0) {
    console.log('num is less than 0');
} else  {
    console.log('num is 0');
}

//Q4 for
let numbers = [];

for(let i =0; i < 100; i++) {
    numbers.push(i);
}
console.log(numbers);


//Q5
let mixed = [4, '2', 5, '8', '9', 0, 1];

for(let i = 0; i < mixed.length; i++) {
    let value = mixed[i];

    if(typeof value === 'number') {
        if(value % 2 === 0) {
            console.log('even');
        } else {
            console.log('odd');
        }
    } else {
           console.log('not number');
    }
}

