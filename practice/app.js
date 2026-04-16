// alert('Hello World!');
console.log('Hello World!');

// let text = 'JavaScriptの練習';
// console.log(text);

// text = 'JavaScriptをマスターした';
// console.log(text);

// console.log('elephant');
// console.log(elephant);

// let name = 'ジョニー';
// let greet = '私は' + name + '！';
// console.log(greet);

// let numTen = 10;
// let strTen = '10';
// console.log(numTen, strTen);

// let minus = -10;
// let decimal = 1.1;
// console.log(minus, decimal);

// 足し算
// let num1 = 25;
// let num2 = 2;
// console.log(num1 + num2);

// 引き算
// let num1 = 25;
// let num2 = 2;
// console.log(num1 - num2);

// 掛け算
// let num1 = 25;
// let num2 = 2;
// console.log(num1 * num2);

// 割り算
// let num1 = 50;
// let num2 = 2;
// console.log(num1 / num2);

// let number = 5;
// number += 3; // number = number + 3と同じ
// console.log(number);
// 以下を追記
// number -= 1; // number = number - 1と同じ
// console.log(number);
// number *= 5; // number = number * 5と同じ
// console.log(number);
// number /= 7; // number = number / 7と同じ
// console.log(number);

// インクリメント（1 を足す）
// let increment = 0;
// console.log(increment);
// increment++; // increment += 1と同じ
// console.log(increment);

// let decrement = 10;
// console.log(decrement);
// decrement--; // decrement -= 1と同じ
// console.log(decrement);

// 剰余（割った余り）
// let bigNum = 25;
// let smallNum = 2;
// console.log(bigNum % smallNum); // 25 / 2 = 12 あまり 1 なので1が表示される

// 累乗
// let bigNum = 25;
// let smallNum = 2;
// console.log(bigNum ** smallNum); // 25の2乗なので、25 * 25となり、625が表示される

// let names = ['John', 'Bob', 'Michael', 'Emma'];
// console.log('names[0] => ', names[0]);
// console.log('names[1] => ', names[1]);
// console.log('names[2] => ', names[2]);
// console.log('names[3] => ', names[3]);
// console.log('names.length => ', names.length);

// let Andy = {};
// Andy.name = 'Andy';
// Andy.age = 19;
// Andy.bloodType = 'B';
// Andy.favorite = 'sweets';
// console.log(Andy.bloodType); // => B

// function getArea() {
  // let radius = 2;
  // let circle = radius * radius * 3.14;
  // console.log('円の面積は' + circle + 'です');
// }
// getArea();   // ←これが関数の呼び出し、何回でも呼び出すことができる

// function getArea(radius) {
  // let circle = radius * radius * 3.14;
  // console.log('円の面積は' + circle + 'です');
// }

// getArea(5);
// getArea(6);
// getArea(10);

// function doFunc(callback) {
  // console.log('doFuncが呼び出されました');
  // callback();
// }

// 以下を追記
// doFunc(function() {
  // console.log('コールバック関数が呼び出されました');
// });

// function doFunc(callback) {
  // console.log('doFuncが呼び出されました');
  // callback();
// }

// function output() {
  // console.log('コールバック関数が呼び出されました');
// }

// doFunc(output)  // 名前付きの関数を渡す時は、()を付けずに渡す

let John = {
  name: 'John',  // key（キー）: value（バリュー）
  age: 26,
  bloodType: 'A',
  favorite: 'card',
  sing: function() {
    console.log('LA~LA~LA~~~♪');
  }
};

John.sing();

// 数値を操作する時に便利なメソッドをたくさん持っている、Mathというオブジェクト

let round = Math.round(2.86); // 四捨五入
console.log('round => ', round);

let ceil = Math.ceil(4.05);   // 切り上げ
console.log('ceil => ', ceil);

let floor = Math.floor(4.98); // 切り下げ
console.log('floor => ', floor);

let random = Math.random(); // 0~1までの乱数の生成
console.log('random => ', random);

let userAge = 0; // 変数の定義を関数の外で行う
myFunc()

function myFunc() {
  userAge = 27; // ここは再代入するように変更
  console.log(userAge); // => 27 // => 27がConsoleに表示される
}

console.log(userAge);   // => userAge is not defined（エラー） // => 27がConsoleに表示される

if (true) {
  console.log('trueです！');
}
console.log('処理が終わりました');

if (false) {
  console.log('trueです！');
}
console.log('処理が終わりました');

let tall = 185;
if (tall >= 180) {
  console.log('高身長です');
}

let val = 26;
console.log(val >= 20);
console.log(val === '26');
console.log(val == '26');
console.log('hello' === 'world');

let myAge = 12;
if (myAge >= 35) {
  console.log('健康診断でバリウムを飲みます');
} else if (myAge >= 20) {
  console.log('お酒が飲めます');
} else if (myAge >= 18) {
  console.log('選挙権があります');
} else {
  console.log('子供です');
}

let loto = 8;

if (loto === 7 || loto === 8) {
  console.log('当たり');
} else {
  console.log('ハズレ');
}

let numVal = 8;
let strVal = 'text'

console.log(numVal === 7 || strVal === 'text');

let userA = '到着';
let userB = '到着';

if (userA === '到着' && userB === '到着') {
  console.log('全員揃ったので出発します。');
} else {
  console.log('揃っていないため、出発できません。');
}

console.log(userA === '到着' && userB === '到着');

let errMsg = '';

// if 文を使った書き方
if (errMsg === '') {
    console.log('ない！');
} else {
    console.log('ある！');
}

// 三項演算子を使った書き方
errMsg === '' ? console.log('ない！') : console.log('ある！');

let number = 1;

// numberを2で割った時
// 割り切れたら「偶数です」、割り切れなかったら「奇数です」
// という文字列をtextに代入する
let text = number % 2 === 0 ? '偶数です' : '奇数です';
console.log(text); // 奇数です

if (1) {
    console.log('hoge');
}

if (0) {
    console.log('piyo');
}

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

console.log(sum);