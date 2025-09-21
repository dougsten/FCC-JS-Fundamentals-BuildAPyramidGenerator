function pyramid(char, rows, reversed) { 
  let result = "";
  let count = rows * 2 - 1; 
  let spaces = Math.floor(count / 2);
  let chars = count - spaces * 2; 
  if (!reversed) {
    for (let i = 0; i < rows; i++) { 
      result += " ".repeat(spaces);
      result += char.repeat(chars);
      result += "\n";
      spaces = count - chars / 2 - 3;
      if (spaces < 1) {spaces = 0}; 
      chars += 2;
      }
    } else {
    spaces = 0;//?
    for (let i = 0; i < rows; i++) { 
      console.log(spaces);
      result += " ".repeat(spaces);
      result += char.repeat(chars);
      result += "\n";
      count
      spaces = Math.floor(count / 2);//?
      chars -= 2;
      if (chars < 1) {chars = 0};
    }
  }
  return result;
}

// console.log(pyramid("o", 4, false));
console.log(pyramid("x", 4, true));

// console.log(pyramid("p", 5, true));