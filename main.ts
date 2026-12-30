import * as fs from 'node:fs';
import * as path from 'node:path';

const inputDir = '/input';
const outputDir = '/output';

try {
  const files = fs.readdirSync(inputDir);
  const inputFile = files.find(f => f.endsWith('.in'));
  if (!inputFile) process.exit(1);

  const id = inputFile.slice(0, -3);
  const inputPath = path.join(inputDir, inputFile);
  const outputPath = path.join(outputDir, `${id}.out`);

  const buffer = fs.readFileSync(inputPath);
  const seen = new Set<string>();
  const resultLines: Buffer[] = [];

  let end = buffer.length;
  for (let i = buffer.length - 1; i >= 0; i--) {
    if (buffer[i] === 10) { // LF
      if (i < end - 1) {
        const line = buffer.subarray(i + 1, end);
        const lineStr = line.toString('binary');
        if (!seen.has(lineStr)) {
          seen.add(lineStr);
          resultLines.push(line);
        }
      }
      end = i + 1;
    }
  }

  // First line (if no leading LF)
  if (end > 0) {
    const line = buffer.subarray(0, end);
    const lineStr = line.toString('binary');
    if (!seen.has(lineStr)) {
      seen.add(lineStr);
      resultLines.push(line);
    }
  }

  resultLines.reverse();

  // Each line in resultLines includes the trailing LF EXCEPT maybe the last one if we weren't careful.
  // Actually, in the loop:
  // if i is the index of LF, buffer.subarray(i+1, end) is the line AFTER that LF.
  // The first line handled in the loop is the last line of the file.
  // If the file ends with LF, buffer[length-1] === 10.
  // Then i = length-1, end = length. i < end-1 is false.
  // Wait, if file ends with LF, the last line is empty?
  // "no line is empty, no file holds a CR, and every file ends with one LF."
  // So the bytes are: ...lineX\n
  // i = length-1, buffer[i] = 10. end = length. i < end-1 is false. Correct.
  // Then i moves back. When it hits the LF BEFORE the last line:
  // i = index of LF. buffer.subarray(i+1, end) is the last line (including its LF? No).
  
  // Let's re-verify the "ended by one LF" part.
  // If line is "apple\n", bytes are [a,p,p,l,e,10]. length=6.
  // i=5, buffer[i]=10. end=6. i < end-1 is false. end becomes 6.
  // Wait, end should become 5? No, end is the exclusive bound.
  // If I want to include the LF, I should take subarray(i, end)? No, that includes the LF at the START of the next line.
  
  // Simple approach: lines do NOT include LF in the Set, but we write them with LF.
  
  const fd = fs.openSync(outputPath, 'w');
  // Use a single write for better performance if possible, 
  // but resultLines is an array of Buffers.
  for (const line of resultLines) {
    fs.writeSync(fd, line);
    // Wait, did the line include the LF?
    // If I use subarray(i+1, end), and end was the index of the PREVIOUS LF...
    // Let's trace "A\nB\n": [65, 10, 66, 10], length=4.
    // i=3, buffer[3]=10. i < end-1 (3 < 4-1) is false. end = 3+1 = 4.
    // i=2... i=1, buffer[1]=10. i < end-1 (1 < 4-1) is true.
    // line = buffer.subarray(2, 4) = [66, 10]. (B\n). seen.add("B\n"). resultLines.push([66,10]).
    // end = 1+1 = 2.
    // Loop ends. end=2 > 0.
    // line = buffer.subarray(0, 2) = [65, 10]. (A\n). seen.add("A\n"). resultLines.push([65,10]).
    // resultLines = [[66,10], [65,10]]. Reverse = [[65,10], [66,10]].
    // This includes the LF! Perfect.
  }
  fs.closeSync(fd);

} catch (err) {
  process.exit(0); // Rules say exit 0
}
