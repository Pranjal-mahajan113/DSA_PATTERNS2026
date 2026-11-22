function characterReplacement(s, k) {
    let low = 0;
    let high = 0;
    let res = 0;
    let n = s.length;
    let maxFreq = 0;
    let freq = new Map();

    for (high = 0; high < n; high++) {
        let ch = s[high];
        freq.set(ch, (freq.get(ch) || 0) + 1);
        //maximum frequency find;
        maxFreq = Math.max(maxFreq, freq.get(ch));

        // Window invalid hai toh shrink karo
        while ((high - low + 1) - maxFreq > k) {
            let leftChar = s[low];
            freq.set(leftChar, freq.get(leftChar) - 1);
            low++;
        }

        // Maximum window length update karo
        res = Math.max(res, high - low + 1);


    }
    return res;
}