/**
 * Converts text from Latin script to Cyrillic script.
 *
 * Supports lowercase and uppercase letters, including digraphs like "nj", "lj", and "dž".
 * Special characters, numbers, and punctuation marks are not modified.
 *
 * @param text - The input string in Latin script to be converted.
 * @returns The converted string in Cyrillic script.
 */
export const latinToCyrillic = (text: string): string => {
  const map: { [key: string]: string } = {
    // Digraphs
    dž: "џ",
    lj: "љ",
    nj: "њ",
    dj: "ђ",
    Dž: "Џ",
    Lj: "Љ",
    Nj: "Њ",
    Dj: "Ђ",
    DŽ: "Џ",
    LJ: "Љ",
    NJ: "Њ",
    DJ: "Ђ",

    // Single letters
    a: "а",
    b: "б",
    v: "в",
    g: "г",
    d: "д",
    đ: "ђ",
    e: "е",
    ž: "ж",
    z: "з",
    i: "и",
    j: "ј",
    k: "к",
    l: "л",
    m: "м",
    n: "н",
    o: "о",
    p: "п",
    r: "р",
    s: "с",
    t: "т",
    ć: "ћ",
    u: "у",
    f: "ф",
    h: "х",
    c: "ц",
    č: "ч",
    š: "ш",

    A: "А",
    B: "Б",
    V: "В",
    G: "Г",
    D: "Д",
    Đ: "Ђ",
    E: "Е",
    Ž: "Ж",
    Z: "З",
    I: "И",
    J: "Ј",
    K: "К",
    L: "Л",
    M: "М",
    N: "Н",
    O: "О",
    P: "П",
    R: "Р",
    S: "С",
    T: "Т",
    Ć: "Ћ",
    U: "У",
    F: "Ф",
    H: "Х",
    C: "Ц",
    Č: "Ч",
    Š: "Ш",
  };

  let result = "";
  let i = 0;

  while (i < text.length) {
    const twoChar = text.slice(i, i + 2);
    if (map[twoChar]) {
      result += map[twoChar];
      i += 2;
    } else {
      const oneChar = text[i];
      result += map[oneChar] || oneChar;
      i += 1;
    }
  }

  return result;
};
