// 問題数
const quesCount = 10;

window.addEventListener("load" , (event) => {
	const quesArray = getQustion();

	for (let i = 0; i < quesCount; i++) {
		document.getElementById(`ques-${i + 1}`).innerText = quesArray[i];
	}
});

// No.001-294を取得する
function getQustion() {
	let quesSet = new Set();

	// 重複がないように問題数分のSetを作成する
	while (quesSet.size < quesCount) {
		const randomInt = getRandomInt();
		quesSet.add(`No.${String(randomInt).padStart(3, '0')}`);
	}

	// Setを配列にして昇順にソート
	return Array.from(quesSet).sort();
}
// 1-294の数値を生成
function getRandomInt() {
	// 問題の最小値
	const min = 1;
	// 問題の最大値
  	const max = 294;
	return Math.floor(Math.random() * (max - min + 1)) + min;
}
  
  