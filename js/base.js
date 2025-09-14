window.addEventListener("load" , (event) => {
	const quesArray = getQustion();

	for (let i = 0; i < 10; i++) {
		document.getElementById(`ques-${i + 1}`).innerText = quesArray[i];
	}
});

// No.001-294を取得する
function getQustion() {
	let quesArray = [];

	for (let i = 0; i < 10; i++) {
		const randomInt = getRandomInt();
		quesArray.push(`No.${String(randomInt).padStart(3, '0')}`);
	}
	// 昇順にソートする
	return quesArray.sort();
}
// 1-294の数値を生成
function getRandomInt() {
	const min = 1;
  	const max = 294;
	return Math.floor(Math.random() * (max - min + 1)) + min;
}
  
  