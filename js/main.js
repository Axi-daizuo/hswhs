document.addEventListener('DOMContentLoaded', () => {
	const form = document.getElementById('messageForm');
	if (!form) return;
	const tip = document.getElementById('formTip');
	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const formData = new FormData(form);
		const name = (formData.get('name') || '').toString().trim();
		const content = (formData.get('content') || '').toString().trim();
		if (!name || !content) {
			tip.textContent = '请填写必填项后再提交。';
			return;
		}
		tip.textContent = '提交成功（示例，本页面不做后端存储）。感谢你的分享！';
		form.reset();
	});
});


