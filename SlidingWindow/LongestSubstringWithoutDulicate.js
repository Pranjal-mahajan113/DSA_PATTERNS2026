function longestsubstringWithoutDuplicate(s) {
  let low = 0;
  let high = 0;
  let res = Infinity;
  let freq = new Map();
  let n = s.length;
  for (high = 0; high < n; i++) {
    let highRight = s[high];
    freq.set(highRight, (freq.get(highRight) || 0) + 1);
    while (freq.get(ch) > 1) {
      let leftChar = s[low];

      freq.set(leftChar, freq.get(leftChar) - 1);

      if (freq.get(leftChar) === 0) {
        freq.delete(leftChar);
      }

      low++;
    }
  }
}
