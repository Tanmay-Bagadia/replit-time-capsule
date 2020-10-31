document.write("THE REVERSE OF DIGITS OF A TWO DIGIT NUMBER", "<br>");
document.write("<br>");
function reverse(Tanmay) {
  var x, y, result;
  y = Tanmay % 10;
  x = Tanmay / 10;
  result = 10 * y + x;
  var z = parseInt(result, 10);
  return z;
}
document.write("The reverse of number 71 is", reverse(71), "<br>");
document.write("The reverse of number 69 is", reverse(69), "<br>");
document.write("The reverse of number 98 is", reverse(98), "<br>");
