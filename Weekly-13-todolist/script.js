var bigbog = [];
var toDel = 0;
var string
var allOfIt = "";
function addThing() {
	allOfIt += (bigbog.length + 1) + ". ";
	allOfIt += document.getElementById("userInput").value;
	allOfIt += String("</br>");
	bigbog.push(String(document.getElementById("userInput").value));
	document.getElementById("bigbogs").innerHTML = allOfIt;
	document.getElementById("userInput").value = "";
}
function del() {
	var toDel = document.getElementById("delete").value;
	toDel = toDel - 1;
	bigbog.splice(toDel, 1);
	allOfIt = "";
	for(var i=0; i<bigbog.length; i++) {
		allOfIt += String(i + 1) + ". ";
		allOfIt += bigbog[i];
		allOfIt += String("</br>");
	}
	document.getElementById("bigbogs").innerHTML = allOfIt;
}