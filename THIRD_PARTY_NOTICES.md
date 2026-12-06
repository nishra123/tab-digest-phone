# Third-party notices

Tab Digest's own code is the author's. Tabby AI, the optional on-device AI, is built on the open-source parts below. All of them allow commercial use, changes and redistribution under the Apache License 2.0, as long as this notice and the licence text are kept. "Tabby AI" is Tab Digest's own name for the feature; it is not a product of, or endorsed by, the projects below.

| Part | What it does | Who makes it | Licence |
|---|---|---|---|
| [WebLLM](https://github.com/mlc-ai/web-llm) (`@mlc-ai/web-llm`) | Runs the model in the browser (bundled into `ai-engine.js` and `ai-worker.js`) | MLC AI | Apache 2.0 |
| [MLC LLM model libraries](https://github.com/mlc-ai/binary-mlc-llm-libs) | The model's GPU code (`ai-libs/*.wasm`) | MLC AI | Apache 2.0 |
| [Qwen2.5-0.5B-Instruct](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct) | Tabby AI Mini | Qwen team, Alibaba Cloud | Apache 2.0 |
| [Qwen2.5-1.5B-Instruct](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct) | Tabby AI | Qwen team, Alibaba Cloud | Apache 2.0 |
| [Qwen3-4B](https://huggingface.co/Qwen/Qwen3-4B) | Tabby AI Plus | Qwen team, Alibaba Cloud | Apache 2.0 |

The model weights are not shipped with Tab Digest: each device downloads them from Hugging Face (the `mlc-ai/*-MLC` 4-bit conversions of the models above) when its owner turns Tabby AI on.

Not every Qwen model is Apache 2.0. Qwen2.5-3B and Qwen2.5-72B have their own licences (Qwen2.5-3B is research-only), so check the licence before adding a model.

The full Apache License 2.0 text ships with the app as `ai-libs/LICENSE.txt` and is at https://www.apache.org/licenses/LICENSE-2.0.
