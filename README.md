# Fastest Node 22 Deduper

Built for make.fun bounty.

## Approach
1. Read the entire file into a Buffer.
2. Iterate backwards from the end of the Buffer.
3. Identify line boundaries by searching for LF (byte 10).
4. For each line, check if it has been seen before using a Set of binary strings.
5. Store the first occurrence (last in original file) in an array.
6. Reverse the array to maintain the order of last occurrences.
7. Write the result to the output file using synchronous writes for speed.

This approach is O(N) where N is the number of bytes in the file, and O(L) space where L is the number of unique lines. Using binary strings as keys for the Set avoids UTF-8 decoding overhead where possible.

## Badges
[![make.fun · u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/msekhardhar-cell/fastest-node-deduper-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/msekhardhar-cell/fastest-node-deduper-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
