export async function decodeAudioFile(file: File): Promise<AudioBuffer> {
  const ctx = new AudioContext();
  const data = await file.arrayBuffer();
  const buffer = await ctx.decodeAudioData(data.slice(0));
  await ctx.close();
  return buffer;
}

export function audioBufferToWav(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const length = buffer.length * numChannels * 2;
  const arrayBuffer = new ArrayBuffer(44 + length);
  const view = new DataView(arrayBuffer);

  writeString(view, 0, "RIFF");
  view.setUint32(4, 36 + length, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, "data");
  view.setUint32(40, length, true);

  const channels: Float32Array[] = [];
  for (let i = 0; i < numChannels; i += 1) {
    channels.push(buffer.getChannelData(i));
  }

  let offset = 44;
  for (let i = 0; i < buffer.length; i += 1) {
    for (let ch = 0; ch < numChannels; ch += 1) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([arrayBuffer], { type: "audio/wav" });
}

function writeString(view: DataView, offset: number, text: string) {
  for (let i = 0; i < text.length; i += 1) {
    view.setUint8(offset + i, text.charCodeAt(i));
  }
}

export function sliceAudioBuffer(
  buffer: AudioBuffer,
  startSec: number,
  endSec: number,
): AudioBuffer {
  const ctx = new OfflineAudioContext(
    buffer.numberOfChannels,
    Math.max(1, Math.floor((endSec - startSec) * buffer.sampleRate)),
    buffer.sampleRate,
  );
  const source = ctx.createBufferSource();
  const start = Math.max(0, startSec);
  const duration = Math.max(0, endSec - start);
  const trimmed = ctx.createBuffer(
    buffer.numberOfChannels,
    Math.floor(duration * buffer.sampleRate),
    buffer.sampleRate,
  );
  const startOffset = Math.floor(start * buffer.sampleRate);
  for (let ch = 0; ch < buffer.numberOfChannels; ch += 1) {
    trimmed.copyToChannel(
      buffer.getChannelData(ch).subarray(startOffset, startOffset + trimmed.length),
      ch,
    );
  }
  source.buffer = trimmed;
  source.connect(ctx.destination);
  source.start();
  return trimmed;
}