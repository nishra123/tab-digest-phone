# Third-party notices

Tab Digest's own code is the author's. Tabby AI, the optional on-device AI, is built on the open-source parts below. All of them allow commercial use, changes and redistribution under the MIT licence or the Apache License 2.0, as long as this notice and the licence texts are kept. "Tabby AI" is Tab Digest's own name for the feature; it is not a product of, or endorsed by, the projects below.

| Part | What it does | Who makes it | Licence |
|---|---|---|---|
| [wllama](https://github.com/ngxson/wllama) (`@wllama/wllama`, `@wllama/wllama-compat`) | Runs the model in the browser (bundled into `ai-engine.js`; `ai-libs/wllama.wasm`, `ai-libs/wllama-compat.wasm`) | Xuan Son Nguyen | MIT |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) (inside wllama) | The model runtime, compiled to WebAssembly | The ggml authors | MIT |
| [Qwen2.5-0.5B-Instruct](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct) | Tabby AI Mini | Qwen team, Alibaba Cloud | Apache 2.0 |
| [Qwen2.5-1.5B-Instruct](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct) | Tabby AI | Qwen team, Alibaba Cloud | Apache 2.0 |
| [Qwen3-4B](https://huggingface.co/Qwen/Qwen3-4B) | Tabby AI Plus | Qwen team, Alibaba Cloud | Apache 2.0 |

The model weights are not shipped with Tab Digest: each device downloads one from Hugging Face (the official 4-bit GGUF files in the `Qwen/*-GGUF` repositories) when its owner turns Tabby AI on.

Not every Qwen model is Apache 2.0. Qwen2.5-3B and Qwen2.5-72B have their own licences (Qwen2.5-3B is research-only), so check the licence before adding a model.

The MIT licence text of wllama ships with the app as `ai-libs/LICENSE-wllama.txt`. llama.cpp's MIT licence: Copyright (c) the ggml authors; same terms as wllama's (https://github.com/ggml-org/llama.cpp/blob/master/LICENSE). The Apache License 2.0 that covers the Qwen models is at https://www.apache.org/licenses/LICENSE-2.0.

Versions 1.7.0 to 1.7.2 used [WebLLM](https://github.com/mlc-ai/web-llm) and the MLC model libraries (Apache 2.0) instead of wllama.
