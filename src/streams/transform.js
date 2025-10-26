import { Transform } from 'node:stream';

const transform = async () => {
  const reversedStream = new Transform({
    transform(chunk, _encoding, callback) {
      const reversed = chunk.toString().split('').reverse().join('');
      callback(null, reversed);
    }
  });

  process.stdin.pipe(reversedStream).pipe(process.stdout);
};

await transform();
