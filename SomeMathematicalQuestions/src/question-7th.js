document.write("THE SUM OF DIGITS OF A THREE DIGIT NUMBER", "<br>");
document.write("<br>");
function digit(number) {
  var a, b, c;
  a = number % 10;
  b = number / 10;
  c = b + a;
  var x = parseInt(c, 10);
  return x;
}
document.write(
  "When the number is 49",
  " . The sum of digits of the number will be ",
  digit(49),
  "<br>"
);
document.write(
  "When the number is 97",
  " . The sum of digit of the number will be",
  digit(97),
  "<br>"
);
document.write(
  "When the number is 38",
  " . The sum of digit of the number will be",
  digit(38),
  "<br>"
);
document.write("<br>");
