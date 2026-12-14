import type { LocalEngine } from './assess.ts'
import { grammar } from './grammar'
import { Wllama } from '@wllama/wllama'
import wasm from '@wllama/wllama/esm/wasm/wllama.wasm?url'

const repo = 'Qwen/Qwen2.5-3B-Instruct-GGUF'
const cacheKey = 'ielts-assessor-qwen-gguf-v1'
const quant = /^qwen2\.5-3b-instruct-q4_k_m\.gguf$/i

async function downloadName(signal: AbortSignal) {
  let file = ''
  try {
    file = localStorage.getItem(cacheKey) || ''
  } catch {
    /* Private browsing. */
  }
  if (!quant.test(file)) {
    const res = await fetch('https://huggingface.co/api/models/' + repo, {
      signal,
      referrerPolicy: 'no-referrer',
      credentials: 'omit',
    })
    if (!res.ok) throw Error('Model catalog unavailable')
    const meta = await res.json()
    file = meta.siblings.find((v: { rfilename: string }) => quant.test(v.rfilename))?.rfilename
  }
  if (!quant.test(file)) throw Error('Missing Q4_K_M model')
  return file
}

export async function loadEngine(
  file: File | undefined,
  signal: AbortSignal,
  progress: (label: string) => void,
): Promise<LocalEngine> {
  if (file && (await file.slice(0, 4).text()) !== 'GGUF')
    throw Error('Tệp đã chọn không có định dạng GGUF.')
  signal.throwIfAborted()
  const engine = new Wllama({ default: wasm }, { allowOffline: true, suppressNativeLog: true })
  const options = {
    n_ctx: 6144,
    n_batch: 128,
    n_ubatch: 64,
    n_threads: window.crossOriginIsolated ? Math.min(6, navigator.hardwareConcurrency || 2) : 1,
  }
  let closed = false
  const release = () => {
    if (closed) return
    closed = true
    void engine.exit().catch(() => {})
  }
  signal.addEventListener('abort', release, { once: true })
  try {
    if (file) {
      progress('Đang mở mô hình trên thiết bị…')
      await engine.loadModel([file], options)
    } else {
      const name = await downloadName(signal)
      await engine.loadModelFromUrl('https://huggingface.co/' + repo + '/resolve/main/' + name, {
        ...options,
        signal,
        progressCallback: ({ loaded, total }) =>
          progress(
            total && loaded >= total
              ? 'Đang khởi động AI…'
              : total
                ? 'Đang tải mô hình · ' + Math.round((loaded * 100) / total) + '%'
                : 'Đang tải mô hình…',
          ),
      })
      try {
        localStorage.setItem(cacheKey, name)
      } catch {
        /* Cache is optional. */
      }
    }
    signal.throwIfAborted()
    signal.removeEventListener('abort', release)
    const meta = engine.getModelMetadata()
    const name = (meta.meta['general.name'] || file?.name || 'Qwen2.5 3B Instruct').slice(0, 90)
    return {
      name,
      close: release,
      async generate(system, payload, schema, maxTokens, abortSignal) {
        let output = ''
        await engine.createChatCompletion({
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: payload },
          ],
          grammar: grammar(schema),
          max_tokens: maxTokens,
          temperature: 0.1,
          stream: true,
          return_progress: true,
          cache_prompt: true,
          abortSignal,
          onData(chunk) {
            output += chunk.choices?.[0]?.delta?.content ?? ''
          },
          chat_template_kwargs: { enable_thinking: false },
        })
        return output
      },
    }
  } catch (e) {
    signal.removeEventListener('abort', release)
    release()
    if (signal.aborted) throw e
    throw Error(
      file
        ? 'Không thể mở mô hình này. Hãy thử mô hình Instruct dạng GGUF phù hợp với bộ nhớ máy và trình duyệt Chrome mới.'
        : 'Không thể tải hoặc mở Qwen. Kiểm tra kết nối tới Hugging Face và dung lượng máy, hoặc chọn tệp GGUF có sẵn.',
    )
  }
}
