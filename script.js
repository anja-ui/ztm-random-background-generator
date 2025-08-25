var css = document.querySelector("h3");
var color1 = document.querySelector(".color1");
var color2 = document.querySelector(".color2");
var body = document.getElementById("gradient");
var btnRandom = document.getElementById("btnRandom");


function setGradient() {
	body.style.background = 
	"linear-gradient(to right, " 
	+ color1.value 
	+ ", " 
	+ color2.value 
	+ ")";

	css.textContent = body.style.background + ";";
}


function randomiseColor(){

	colourHex = "#";
	colourHexLength = colourHex.length;
	
	do{ 
		var hexNumber = Math.floor(Math.random() * 16);
		if(hexNumber <= 9){
			colourHex += hexNumber;
		}else{
			switch (hexNumber) {
				case 10: {
					colourHex += "a";
					break;
				}
				case 11: {
					colourHex += "b";
					break;
				}
				case 12: {
					colourHex += "c";
					break;
				}
				case 13: {
					colourHex += "d";
					break;
				}
				case 14: {
					colourHex += "e";
					break;
				}
				case 15: {
					colourHex += "f";
					break;
				}
			default: colourHex+= 0;
			}
		}
		colourHexLength++;
	} while (colourHexLength < 7);

	return colourHex;
}


function allocateHex(){
	color1.value = randomiseColor();
	color2.value = randomiseColor();
	setGradient();
}


color1.addEventListener("input", setGradient);

color2.addEventListener("input", setGradient);

btnRandom.addEventListener("click", allocateHex)

setGradient();