let clickCount = 0;
function revealSurprise() {
	clickCount++;
	const img= document.getElementById('main-image');
	const message= document.getElementById('hidden-message');
	const btn= document.querySelector('button');
	if (clickCount === 1){
		img.src ="sush.jpeg";
		message.style.display= "block";
		message.innerHTML= "YOU ARE IDIOT!😁(Also, you're the best❤️)";
		btn.innerHTML= "CLICK AGAIN FOR REAL SURPRISE";
	}
	else if (clickCount === 2) {
		img.src = "fun.jpg";
		message.innerHTML= "JUST KIDDING!😂😂";
		btn.innerHTML= "OKAY, I'M DONE!";
		btn.style.backgroundColor= "#ff4757";
	}
}