function pyramid(char, rows, vtxDown) {
  const space = " ";
  let numSpaces = 0;
  let length = (Math.floor(rows * 2 - 1));//?
  let chars = "";
  let outStr = "\n";
  if (!vtxDown) {
    let numChars = -1;
    for (let i = 0; i < rows; i++) {
      numChars += 2;
      numSpaces = (length - numChars) / 2;
      chars = char.repeat(numChars);
      const spaces = space.repeat(numSpaces);
      outStr = outStr + `${spaces}${chars}` + "\n" ;
    };
    return outStr;
  } else if (vtxDown) {
    let numChars = rows * 2 + 1;
    for (let i = 0; i < rows; i++) {
      numChars -= 2;
      if (numChars < 1) {
        numChars = 1;
      }
      numSpaces = (length - numChars) / 2;
      chars = char.repeat(numChars);
      const spaces = space.repeat(numSpaces);
      outStr = outStr + `${spaces}${chars}` + "\n" ;
    };
    return outStr;
  };
};

console.log(pyramid("o", 4, false));
console.log(pyramid("p", 5, true));
