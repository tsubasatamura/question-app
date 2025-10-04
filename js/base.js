// 問題数
const quesCount = 10;

window.addEventListener('load' , (event) => {
	const quesArray = getQustionCivilServant();

	for (let i = 0; i < quesCount; i++) {
		document.getElementById(`ques-${i + 1}`).innerText = quesArray[i];
	}
});

document.addEventListener('DOMContentLoaded', () => {
	const selectQues = document.getElementById('select-ques');
  	selectQues.addEventListener('change', (event) => {
		let quesArray;
		if (selectQues.value == 'civil-servant') {
			quesArray = getQustionCivilServant();
		} else if (selectQues.value == 'autonomy') {
			quesArray = getQustionAutonomy();
		}

		for (let i = 0; i < quesCount; i++) {
			document.getElementById(`ques-${i + 1}`).innerText = quesArray[i];
		}
  	});
});

// 地方公務員法の問題を取得する
function getQustionCivilServant() {
	let quesSet = new Set();

	// 重複がないように問題数分のSetを作成する
	while (quesSet.size < quesCount) {
		const randomInt = getRandomIntCivilServant();
		quesSet.add(`No.${String(randomInt).padStart(3, '0')}`);
	}

	// Setを配列にして昇順にソート
	return Array.from(quesSet).sort();
}

// 地方自治法の問題を取得する
function getQustionAutonomy() {
	let quesSet = new Set();

	// 重複がないように問題数分のSetを作成する
	while (quesSet.size < quesCount) {
		const randomInt = getRandomIntAutonomy();
		quesSet.add(`No.${String(randomInt).padStart(3, '0')}`);
	}

	// Setを配列にして昇順にソート
	return Array.from(quesSet).sort();
}

// 地方公務員法の問題数(1-293)を生成
function getRandomIntCivilServant() {
	// 問題の最小値
	const min = 1;
	// 問題の最大値
  	const max = 293;
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 地方自治法の問題数(43-405)を生成
function getRandomIntAutonomy() {
	// 問題の最小値
	const min = 43;
	// 問題の最大値
  	const max = 405;
	return Math.floor(Math.random() * (max - min + 1)) + min;
}
  
  