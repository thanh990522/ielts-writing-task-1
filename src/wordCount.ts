export function countWords(value: string) {
  return (value.match(/[\p{L}\p{N}]+(?:(?:['’‐‑-]|(?<=\d)[.,](?=\d))[\p{L}\p{N}]+)*%?/gu) ?? []).length
}
