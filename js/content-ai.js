// AI course: maths → neural nets → PyTorch → language models → transformers →
// training at scale → post-training & alignment → safety → building your own.
window.COURSE_AI = {
  id: "ai", name: "AI", short: "Build AI", color: "#8B6CFF", dark: "#5B3FD1", soft: "#ECE6FF", icon: "🧠",
  units: [
    { t: "The maths you need", d: "Vectors, matrices, gradients, probability", lessons: [
      { t: "Vectors & dot products", teach: [
        ["Everything is a vector", "A vector is a list of numbers: <code>[0.2, −1.3, 0.7]</code>. In LLMs, every token becomes a vector (an <b>embedding</b>) with hundreds or thousands of dimensions."],
        ["Dot product = similarity", "a·b = Σ aᵢbᵢ. Large when vectors point the same way, 0 when orthogonal, negative when opposite.<br><b>Cosine similarity</b> = a·b ÷ (|a||b|), between −1 and 1. Attention is built on dot products."]],
        q: [
          ["mc", "[1, 2, 3] · [4, 5, 6] = ?", ["32", "21", "90"], 0, "4 + 10 + 18 = 32."],
          ["mc", "Two orthogonal vectors have a dot product of…", ["1", "0", "−1"], 1, "They share no direction."],
          ["tf", "Cosine similarity of a vector with itself is 1.", true, "Same direction."],
          ["mc", "[1, 0] · [0, 5] = ?", ["5", "0", "1"], 1, "1×0 + 0×5."],
          ["mc", "Why is the dot product central to transformers?", ["It scores how relevant one token is to another", "It sorts tokens alphabetically", "It compresses files"], 0, "Query · key = attention score."]
        ] },
      { t: "Matrices & shapes", teach: [
        ["A layer is a matrix multiply", "<code>y = W x + b</code>. W has shape (out × in). Multiplying (m×n) by (n×p) gives (m×p): the inner dimensions must match."],
        ["Batches", "We stack inputs as rows: X is (batch × features). <code>X @ W</code> with W (features × hidden) → (batch × hidden). Debugging ML is 50% shape-checking."]],
        q: [
          ["mc", "(32 × 768) @ (768 × 3072) has shape…", ["32 × 3072", "768 × 768", "Error"], 0, "Inner dims cancel."],
          ["mc", "(10 × 5) @ (10 × 5) is…", ["10 × 10", "5 × 5", "an error"], 2, "Inner dims 5 and 10 don't match. You'd need a transpose."],
          ["mc", "A linear layer mapping 512 → 2048 features has a weight matrix with how many numbers?", ["2,560", "1,048,576", "2,048"], 1, "512 × 2048 = 1,048,576 (plus 2048 biases)."],
          ["tf", "Matrix multiplication is commutative (AB = BA).", false, "Order matters."],
          ["mc", "Shape of W in nn.Linear(in=100, out=10) as PyTorch stores it?", ["10 × 100", "100 × 10", "10 × 10"], 0, "PyTorch stores (out_features × in_features)."]
        ] },
      { t: "Derivatives & gradients", teach: [
        ["Slope tells you which way to step", "The derivative f'(x) is the slope. For f(x) = x², f'(x) = 2x.<br>The <b>gradient</b> is the vector of partial derivatives: it points uphill. We step the other way to reduce the loss."],
        ["Chain rule", "d/dx f(g(x)) = f'(g(x)) · g'(x). Backpropagation is just the chain rule applied through every layer, from the loss back to the weights."]],
        q: [
          ["mc", "Derivative of x² at x = 3?", ["3", "6", "9"], 1, "2x = 6."],
          ["mc", "x = 3, gradient 6, learning rate 0.1. One gradient-descent step gives x = ?", ["2.4", "3.6", "2.9"], 0, "x ← x − lr·grad = 3 − 0.6."],
          ["mc", "d/dx (3x + 1)² = ?", ["2(3x+1)", "6(3x+1)", "3"], 1, "Chain rule: 2(3x+1) · 3."],
          ["tf", "Gradient descent moves weights in the direction of the gradient.", false, "Opposite direction: downhill."],
          ["mc", "Backprop computes…", ["the loss's gradient w.r.t. every parameter", "the next token", "the learning rate"], 0, "Then the optimizer uses those gradients."]
        ] },
      { t: "Probability & softmax", teach: [
        ["Softmax", "Turns raw scores (<b>logits</b>) into probabilities: pᵢ = e^zᵢ ÷ Σ e^zⱼ. All positive, sum to 1.<br><b>Temperature</b>: divide logits by T. T > 1 flattens; T < 1 sharpens."],
        ["Cross-entropy loss", "Loss = −log p(correct). Confident & right → near 0. Confident & wrong → huge.<br>Guessing uniformly over V options gives loss ln(V)."]],
        q: [
          ["mc", "softmax([0, 0]) = ?", ["[0, 0]", "[0.5, 0.5]", "[1, 0]"], 1, "Equal logits → equal probabilities."],
          ["mc", "Model gives the correct token p = 1. Cross-entropy = ?", ["1", "0", "∞"], 1, "−ln(1) = 0."],
          ["mc", "Uniform guessing over a 50,000-token vocabulary: loss ≈ ?", ["10.8", "50,000", "0.5"], 0, "ln(50,000) ≈ 10.8. A good first sanity check for a fresh model."],
          ["tf", "Higher sampling temperature makes outputs more random.", true, "Flatter distribution."],
          ["mc", "Adding the same constant to every logit changes softmax how?", ["Not at all", "Doubles it", "Flattens it"], 0, "It cancels in the ratio, which is why we subtract the max for numerical stability."]
        ] }
    ] },
    { t: "Neural nets from scratch", d: "Neurons, loss, backprop, NumPy", lessons: [
      { t: "Neurons & activations", teach: [
        ["A neuron", "output = activation(w·x + b). Stack many into a layer; stack layers into an <b>MLP</b>."],
        ["Why non-linearity?", "Stacking linear layers is still one linear layer. Activations like <b>ReLU</b> max(0, x), <b>GELU</b>, or sigmoid let networks bend and approximate any function."]],
        q: [
          ["mc", "ReLU(−3) = ?", ["−3", "0", "3"], 1, "max(0, −3)."],
          ["tf", "Two stacked linear layers with no activation can represent more than one linear layer.", false, "W₂(W₁x) = (W₂W₁)x: still linear."],
          ["mc", "Which activation do modern LLM MLPs commonly use?", ["Step function", "GELU / SwiGLU", "Identity"], 1, "Smooth, gated activations work best."],
          ["mc", "A neuron has w = [2, −1], b = 1, x = [1, 3]. Pre-activation?", ["0", "2", "−1"], 0, "2·1 + (−1)·3 + 1 = 0."],
          ["mc", "Sigmoid outputs are always between…", ["−1 and 1", "0 and 1", "0 and ∞"], 1, "Useful for probabilities, but it saturates."]
        ] },
      { t: "Loss & gradient descent", teach: [
        ["The training recipe", "1) Forward pass → predictions. 2) Loss measures the error. 3) Backward pass → gradients. 4) Update: w ← w − lr · ∇w. Repeat millions of times."],
        ["Learning rate & batches", "Too high → loss explodes or oscillates. Too low → painfully slow.<br><b>Mini-batch SGD</b>: estimate the gradient on a small batch. An <b>epoch</b> = one pass over the dataset."]],
        q: [
          ["mc", "Your loss suddenly becomes NaN early in training. Most likely culprit?", ["Learning rate too high", "Dataset too large", "Too few epochs"], 0, "Divergence often shows up as exploding loss/NaN."],
          ["mc", "MSE of predictions [2, 4] vs targets [1, 5]?", ["1", "2", "0"], 0, "((1)² + (−1)²) / 2 = 1."],
          ["tf", "One epoch means one pass through the whole training set.", true, "Many steps = many batches."],
          ["mc", "Classification tasks usually use which loss?", ["Cross-entropy", "MSE", "L1"], 0, "Pairs naturally with softmax."],
          ["mc", "Why mini-batches instead of the full dataset per step?", ["Faster, noisy-but-useful gradient estimates", "Exact gradients", "It needs less data"], 0, "More updates for the same compute."]
        ] },
      { t: "Backpropagation", teach: [
        ["Computational graphs", "Every operation (add, multiply, ReLU) is a node. Forward pass computes values and caches them. Backward pass walks the graph in reverse, multiplying local derivatives (chain rule)."],
        ["Vanishing gradients", "Multiplying many small derivatives (e.g. saturated sigmoids) → gradients near 0 in early layers. Fixes: ReLU-family activations, <b>residual connections</b>, normalisation, good initialisation."]],
        q: [
          ["mc", "z = x · y with x = 3, y = 4. ∂z/∂x = ?", ["3", "4", "12"], 1, "The derivative of x·y w.r.t. x is y."],
          ["mc", "z = x + y. Upstream gradient is 5. Gradient flowing to x?", ["5", "0", "10"], 0, "Addition passes gradients through unchanged."],
          ["tf", "Residual connections help gradients flow through very deep networks.", true, "They add an identity path."],
          ["mc", "What does the forward pass cache for the backward pass?", ["Intermediate activations", "The learning rate", "The test set"], 0, "Needed for local derivatives: this is why training uses lots of memory."],
          ["mc", "ReLU's gradient for a positive input is…", ["0", "1", "x"], 1, "And 0 for negative inputs."]
        ] },
      { t: "Read the code: NumPy", teach: [
        ["A forward pass in NumPy", "<code>h = np.maximum(0, W1 @ x + b1)</code><br><code>logits = W2 @ h + b2</code><br>Reading code like this fluently is the first step to writing your own models."]],
        q: [
          ["mc", "What is h?", ["[0., 2.]", "[−1.5, 2.]", "[1.5, 2.]"], 0, "W@x = [0.5−2, 2] = [−1.5, 2] → ReLU → [0, 2].", "x = np.array([1.0, 2.0])\nW = np.array([[0.5, -1.0],\n              [2.0,  0.0]])\nh = np.maximum(0, W @ x)"],
          ["mc", "What does this compute?", ["Softmax", "Cross-entropy", "ReLU"], 0, "Subtracting the max is for numerical stability.", "def f(z):\n    e = np.exp(z - z.max())\n    return e / e.sum()"],
          ["mc", "What is loss if p = softmax output and y is the index of the true class?", ["-np.log(p[y])", "np.log(p[y])", "p[y] - 1"], 0, "Negative log-likelihood of the correct class."],
          ["mc", "x.shape is (64, 784). W.shape is (784, 128). (x @ W).shape?", ["(64, 128)", "(784, 128)", "(64, 784)"], 0, "Batch of 64, 128 hidden units."],
          ["tf", "This line performs one gradient-descent update.", true, "w ← w − lr·grad.", "w -= lr * grad_w"]
        ] }
    ] },
    { t: "PyTorch & training", d: "Tensors, autograd, training loops", lessons: [
      { t: "Tensors & autograd", teach: [
        ["Tensors", "PyTorch tensors are NumPy arrays that run on GPUs and track gradients.<br><code>x = torch.tensor(3.0, requires_grad=True)</code>"],
        ["Autograd", "Build a computation, call <code>loss.backward()</code>, read <code>x.grad</code>. Models subclass <code>nn.Module</code>; layers like <code>nn.Linear</code> hold parameters."]],
        q: [
          ["mc", "What is x.grad?", ["3", "6", "9"], 1, "dy/dx = 2x = 6.", "x = torch.tensor(3.0, requires_grad=True)\ny = x ** 2\ny.backward()\nprint(x.grad)"],
          ["mc", "Which method holds the computation in an nn.Module?", ["__init__", "forward", "backward"], 1, "You define forward; autograd gives you backward."],
          ["tf", "Calling .backward() twice without zeroing adds the gradients together.", true, "Gradients accumulate by default."],
          ["mc", "Move a model to the GPU with…", ["model.to('cuda')", "model.gpu = True", "torch.gpu(model)"], 0, "Data must be moved too."],
          ["mc", "nn.Linear(768, 3072) has how many parameters?", ["2,362,368", "2,359,296", "3,840"], 0, "768×3072 weights + 3072 biases."]
        ] },
      { t: "The training loop", teach: [
        ["Four lines you'll write forever", "<code>opt.zero_grad()</code><br><code>loss = loss_fn(model(x), y)</code><br><code>loss.backward()</code><br><code>opt.step()</code>"],
        ["Train vs eval", "<code>model.eval()</code> switches off dropout etc. Wrap inference in <code>torch.no_grad()</code> to save memory. Always track a <b>validation</b> loss on data the model never trains on."]],
        q: [
          ["mc", "Which order is correct?", ["zero_grad → forward → backward → step", "forward → step → backward → zero_grad", "backward → forward → step → zero_grad"], 0, "Clear old grads, compute loss, backprop, update."],
          ["mc", "You forgot opt.zero_grad(). What happens?", ["Gradients accumulate across steps", "Nothing", "The model resets"], 0, "Updates get bigger and wrong (unless you meant gradient accumulation)."],
          ["tf", "torch.no_grad() is useful during evaluation.", true, "No graph is built, so it saves memory."],
          ["mc", "What does opt.step() do?", ["Updates parameters using their .grad", "Computes gradients", "Loads the next batch"], 0, "The optimizer applies the update rule."],
          ["mc", "Gradient accumulation (summing grads over k mini-batches before step) simulates…", ["a k× larger batch", "a k× higher learning rate", "k more layers"], 0, "Useful when the big batch doesn't fit in memory."]
        ] },
      { t: "Making it train well", teach: [
        ["Overfitting", "Train loss ↓ but validation loss ↑ = memorising. Fixes: more data, dropout, weight decay, data augmentation, early stopping, smaller model."],
        ["Optimisers & schedules", "<b>AdamW</b> is the default for transformers (adaptive per-parameter steps + decoupled weight decay).<br>LR <b>warmup</b> then <b>cosine decay</b>. <b>Gradient clipping</b> (e.g. norm 1.0) prevents spikes."]],
        q: [
          ["mc", "Train loss 0.2, validation loss 1.9 and rising. Diagnosis?", ["Underfitting", "Overfitting", "Perfect fit"], 1, "The model memorises the training set."],
          ["mc", "Default optimiser for training transformers?", ["SGD without momentum", "AdamW", "Newton's method"], 1, "Used by most LLM recipes."],
          ["tf", "Learning-rate warmup helps stabilise the start of training.", true, "Early gradients are noisy and large."],
          ["mc", "Gradient clipping limits…", ["the norm of the gradient", "the dataset size", "the number of layers"], 0, "Prevents a single bad batch from wrecking training."],
          ["mc", "Which does NOT reduce overfitting?", ["Dropout", "More training data", "Training much longer on the same data"], 2, "That usually makes it worse."]
        ] }
    ] },
    { t: "Language modelling", d: "Tokens, embeddings, next-token prediction", lessons: [
      { t: "Tokenization", teach: [
        ["Text → integers", "Models read <b>tokens</b>: sub-word chunks. <b>BPE</b> (byte-pair encoding) starts from bytes and repeatedly merges the most frequent adjacent pair until the vocabulary hits a target size (≈32k–200k+)."],
        ["Rules of thumb", "English: ~4 characters ≈ 1 token ≈ ¾ of a word.<br>Tokenization explains quirks: models struggle to count letters in words because they never see individual letters."]],
        q: [
          ["mc", "BPE builds its vocabulary by…", ["merging the most frequent adjacent pairs", "using a dictionary of words", "random splits"], 0, "Greedy, frequency-based merges."],
          ["mc", "Roughly how many tokens is a 1,000-word English essay?", ["~250", "~1,300", "~10,000"], 1, "≈ 0.75 words per token."],
          ["tf", "Larger vocabularies make sequences shorter but the embedding table bigger.", true, "A classic trade-off."],
          ["mc", "Why do LLMs find 'how many r's in strawberry' tricky?", ["They see tokens, not letters", "They can't count", "The word is too long"], 0, "'strawberry' may be 2–3 tokens."],
          ["mc", "Byte-level BPE guarantees…", ["any string can be encoded (no unknown tokens)", "one token per word", "perfect compression"], 0, "Falls back to raw bytes."]
        ] },
      { t: "Embeddings & next-token prediction", teach: [
        ["Embeddings", "An embedding table has shape (vocab × d_model). Token id 1234 → row 1234. These vectors are learned."],
        ["The objective", "Predict the next token at <b>every</b> position in parallel; loss = average cross-entropy. That's all pretraining is.<br>Generation is <b>autoregressive</b>: sample a token, append, repeat. Sampling: greedy, temperature, top-k, top-p (nucleus)."]],
        q: [
          ["mc", "Vocab 50,000, d_model 1,024. Embedding parameters?", ["51.2M", "1.0M", "50,000"], 0, "50,000 × 1,024."],
          ["mc", "Top-p = 0.9 sampling picks from…", ["the smallest set of tokens with 90% total probability", "the 90 most likely tokens", "tokens with p > 0.9"], 0, "Nucleus sampling adapts the set size."],
          ["tf", "During training a sequence of 1,000 tokens gives ~1,000 prediction targets.", true, "Every position predicts its next token."],
          ["mc", "Greedy decoding means…", ["always pick the most likely token", "sample randomly", "pick the shortest token"], 0, "Deterministic, can be repetitive."],
          ["mc", "Perplexity is…", ["exp(cross-entropy loss)", "loss squared", "the vocab size"], 0, "Effective number of choices the model is 'unsure between'."]
        ] },
      { t: "From bigrams to GPT", teach: [
        ["Bigram baseline", "Count how often token B follows A, normalise → a probability table. Tiny context, so outputs are gibberish, but it's the first model you should build."],
        ["Why neural nets win", "n-gram tables explode in size with context length. Neural LMs share structure through embeddings and generalise to unseen contexts. Transformers let every token look at the whole <b>context window</b>."]],
        q: [
          ["mc", "A bigram model conditions on…", ["the previous token only", "the whole document", "the next token"], 0, "Context length 1."],
          ["mc", "Why can't we just use 20-gram count tables?", ["Most 20-token contexts never appear: the table is sparse and huge", "Counting is illegal", "GPUs can't count"], 0, "The curse of dimensionality."],
          ["tf", "A model's context window is the maximum number of tokens it can attend to at once.", true, "e.g. 8k, 200k, 1M tokens."],
          ["mc", "Loss of a fresh, untrained model with vocab 65 (Shakespeare chars)?", ["≈ 4.17", "≈ 0", "≈ 65"], 0, "ln(65) ≈ 4.17."],
          ["mc", "Andrej Karpathy's 'makemore' and 'nanoGPT' are good for…", ["learning to build LMs from scratch", "serving models in production", "image generation"], 0, "Highly recommended companions to this course."]
        ] }
    ] },
    { t: "Transformers", d: "Attention, blocks, inference", lessons: [
      { t: "Self-attention", teach: [
        ["Q, K, V", "Each token makes a <b>query</b> (what I'm looking for), a <b>key</b> (what I contain) and a <b>value</b> (what I'll share), via learned linear projections."],
        ["Scaled dot-product attention", "Attention(Q,K,V) = softmax(QKᵀ / √d_k) V.<br>Dividing by √d_k stops dot products growing with dimension, which would saturate the softmax."]],
        q: [
          ["mc", "Attention scores come from…", ["Q · K", "V · V", "K · V"], 0, "Queries matched against keys."],
          ["mc", "Why divide by √d_k?", ["Keep score variance stable so softmax doesn't saturate", "To normalise the vocab", "To save memory"], 0, "Large dot products → near one-hot softmax → tiny gradients."],
          ["tf", "Each token's output is a weighted average of value vectors.", true, "Weights are the softmaxed scores."],
          ["mc", "Attention cost grows with sequence length n as…", ["O(n)", "O(n²)", "O(log n)"], 1, "Every token attends to every other."],
          ["mc", "Q, K and V are produced by…", ["learned linear projections of the token vectors", "random noise", "the tokenizer"], 0, "W_Q, W_K, W_V matrices."]
        ] },
      { t: "Causal masks & multi-head", teach: [
        ["Causal mask", "A language model mustn't peek at future tokens. Set scores for future positions to −∞ before softmax → their weight becomes 0."],
        ["Multi-head attention", "Split d_model into h heads of size d_model/h. Each head attends differently (syntax, coreference, copying…). Concatenate, then an output projection W_O."]],
        q: [
          ["mc", "Masked positions are set to what before softmax?", ["0", "−∞", "1"], 1, "e^−∞ = 0."],
          ["mc", "d_model 768 with 12 heads: head dimension?", ["64", "768", "12"], 0, "768 / 12."],
          ["tf", "Multi-head attention uses far more compute than single-head with the same d_model.", false, "Roughly the same: dimensions are split."],
          ["mc", "Why is a causal mask needed in training?", ["So predicting token t can't see token t itself or later", "To speed up softmax", "To drop rare tokens"], 0, "Otherwise the task becomes trivial copying."],
          ["mc", "Encoder-only models like BERT use…", ["bidirectional attention (no causal mask)", "only causal attention", "no attention"], 0, "GPT-style decoders are causal."]
        ] },
      { t: "The transformer block", teach: [
        ["One block (pre-LN)", "x = x + Attention(LayerNorm(x))<br>x = x + MLP(LayerNorm(x))<br>MLP expands ~4× (e.g. 768 → 3072), applies GELU/SwiGLU, projects back."],
        ["The full model", "Embeddings → N blocks → final LayerNorm → unembedding (often tied to the embedding matrix) → logits over the vocab.<br>Position info: learned positions, sinusoids, or <b>RoPE</b> (rotates q & k by position; used by most modern LLMs)."]],
        q: [
          ["mc", "The '+ x' in each sub-layer is called…", ["a residual connection", "dropout", "a mask"], 0, "The residual stream carries information through the network."],
          ["mc", "Typical MLP hidden size for d_model 1,024?", ["~4,096", "~256", "~1,024"], 0, "About 4×."],
          ["tf", "Attention alone, with no positional information, can't tell word order.", true, "It treats inputs as a set."],
          ["mc", "RoPE encodes position by…", ["rotating query & key vectors", "adding a learned bias to logits", "sorting tokens"], 0, "Relative positions fall out of the dot product."],
          ["mc", "'Weight tying' means…", ["the unembedding reuses the embedding matrix", "all layers share weights", "freezing weights"], 0, "Saves parameters, often helps."]
        ] },
      { t: "Counting parameters", teach: [
        ["Rule of thumb", "Each block ≈ <b>12·d²</b> parameters: 4d² for attention (Q, K, V, O) + 8d² for the MLP (two d×4d matrices).<br>Total ≈ 12·L·d² + vocab·d."],
        ["GPT-2 small", "L = 12, d = 768: 12 × 12 × 768² ≈ 85M, plus embeddings 50,257 × 768 ≈ 39M → <b>~124M</b>."]],
        q: [
          ["mc", "Parameters per block with d_model = 1,000?", ["~12M", "~1M", "~4M"], 0, "12 × 1,000²."],
          ["mc", "L = 24, d = 1,024 (ignoring embeddings)?", ["~302M", "~25M", "~1.2B"], 0, "12 × 24 × 1,048,576 ≈ 302M."],
          ["tf", "Doubling d_model roughly quadruples each block's parameters.", true, "Parameters scale with d²."],
          ["mc", "In GPT-2 small, roughly what share of parameters is the embedding table?", ["~30%", "~1%", "~90%"], 0, "39M of 124M."],
          ["mc", "Which part holds the most parameters in a block?", ["MLP", "Attention", "LayerNorm"], 0, "8d² vs 4d²."]
        ] },
      { t: "Inference & the KV cache", teach: [
        ["KV cache", "During generation, past tokens' keys and values don't change, so we cache them. Each new token only computes its own Q, K, V.<br><b>Prefill</b> (process the prompt, compute-bound) vs <b>decode</b> (one token at a time, memory-bandwidth-bound)."],
        ["Making it cheap", "<b>Quantisation</b> (8-bit, 4-bit weights), <b>speculative decoding</b> (small draft model, big model verifies), batching many users, grouped-query attention (fewer K/V heads → smaller cache)."]],
        q: [
          ["mc", "What does the KV cache store?", ["Keys and values of previous tokens", "The vocabulary", "Gradients"], 0, "Avoids recomputing them every step."],
          ["mc", "Token-by-token decoding is usually limited by…", ["memory bandwidth", "disk space", "the tokenizer"], 0, "Weights must be read for every token."],
          ["tf", "Speculative decoding uses a smaller model to propose tokens the large model verifies.", true, "Faster with identical output distribution."],
          ["mc", "Grouped-query attention mainly reduces…", ["KV-cache memory", "vocab size", "training data"], 0, "Several query heads share one K/V head."],
          ["mc", "4-bit quantisation of a 70B model needs roughly how much memory for weights?", ["~35 GB", "~140 GB", "~4 GB"], 0, "70B × 0.5 bytes."]
        ] }
    ] },
    { t: "Training an LLM", d: "Data, scaling laws, parallelism", lessons: [
      { t: "Pretraining data", teach: [
        ["Where tokens come from", "Web crawls (Common Crawl), code, books, papers, multilingual text. Raw web is mostly junk."],
        ["The pipeline", "Extract text → language ID → <b>deduplicate</b> → quality filtering (heuristics + classifiers) → remove toxic/PII content → mix domains. Datasets like FineWeb are open examples. Data quality often matters more than model tricks."]],
        q: [
          ["mc", "Why deduplicate training data?", ["Repeats waste compute and encourage memorisation", "It's required by law", "To increase dataset size"], 0, "Duplicates distort what the model learns."],
          ["tf", "Benchmark contamination means test questions leaked into training data.", true, "It inflates scores."],
          ["mc", "A 'quality classifier' in data pipelines…", ["scores documents to keep the useful ones", "grades model outputs", "labels images"], 0, "e.g. trained to spot educational content."],
          ["mc", "Which is an open, filtered web dataset?", ["FineWeb", "ImageNet", "MNIST"], 0, "From Hugging Face."],
          ["mc", "The 'data mix' controls…", ["proportions of web, code, maths, etc.", "the learning rate", "GPU allocation"], 0, "Strongly shapes model abilities."]
        ] },
      { t: "Scaling laws", teach: [
        ["Predictable improvement", "Loss falls as a smooth <b>power law</b> in parameters N, data D and compute C. Training compute ≈ <b>6·N·D</b> FLOPs."],
        ["Chinchilla", "Compute-optimal training uses ≈ <b>20 tokens per parameter</b>. Modern models often train far longer than that ('overtrain') because a smaller model is cheaper to serve."]],
        q: [
          ["mc", "Compute-optimal tokens for a 7B model (Chinchilla)?", ["~140B", "~7B", "~1.4T"], 0, "20 × 7B."],
          ["mc", "Training compute for N = 7e9, D = 1.4e11?", ["~5.9e21 FLOPs", "~9.8e20", "~4.2e23"], 0, "6 × 7e9 × 1.4e11."],
          ["tf", "Scaling laws let labs predict a big model's loss from small runs.", true, "That's why they're so valuable."],
          ["mc", "Why train a small model on way more than 20 tokens/param?", ["Cheaper inference for the same quality", "It's compute-optimal", "To reduce data"], 0, "You pay once for training but serve forever."],
          ["mc", "The '6' in 6ND comes from…", ["~2 FLOPs forward + ~4 backward per parameter per token", "6 GPUs", "6 layers"], 0, "Backward costs about twice the forward."]
        ] },
      { t: "Engineering at scale", teach: [
        ["Memory", "Mixed-precision training with Adam needs ~<b>16 bytes/parameter</b> (bf16 weights + grads, fp32 master weights + 2 Adam moments), plus activations. Hence many GPUs."],
        ["Parallelism", "<b>Data parallel</b>: copy the model, split the batch, all-reduce gradients. <b>FSDP/ZeRO</b>: shard weights & optimiser state. <b>Tensor parallel</b>: split matrices across GPUs. <b>Pipeline parallel</b>: split layers. <b>MoE</b>: a router sends each token to a few experts: more parameters, same compute per token."]],
        q: [
          ["mc", "Memory for weights + optimiser state, 7B model with Adam (16 B/param)?", ["~112 GB", "~14 GB", "~7 GB"], 0, "7e9 × 16 bytes."],
          ["mc", "Data parallelism synchronises…", ["gradients via all-reduce", "the dataset", "the tokenizer"], 0, "Each replica sees different data."],
          ["tf", "A Mixture-of-Experts model activates only some of its parameters for each token.", true, "Top-k routing."],
          ["mc", "bf16 is popular because it…", ["keeps fp32's exponent range with half the memory", "is more precise than fp32", "is an integer format"], 0, "Fewer overflow problems than fp16."],
          ["mc", "Splitting a single big matrix multiply across GPUs is…", ["tensor parallelism", "pipeline parallelism", "data parallelism"], 0, "Megatron-style."]
        ] }
    ] },
    { t: "Post-training & alignment", d: "SFT, RLHF, Constitutional AI, evals", lessons: [
      { t: "Supervised fine-tuning", teach: [
        ["From base model to assistant", "A pretrained base model continues text. <b>SFT</b> trains it on curated (prompt, ideal response) conversations formatted with a <b>chat template</b> (special tokens for user/assistant turns)."],
        ["Details that matter", "Usually compute loss only on assistant tokens. Small, high-quality datasets go a long way. SFT teaches format and behaviour; most knowledge comes from pretraining."]],
        q: [
          ["mc", "A base model asked 'What is the capital of France?' might…", ["continue with more quiz questions", "always answer politely", "refuse"], 0, "It imitates documents, not assistants."],
          ["mc", "In SFT, loss is typically computed on…", ["assistant response tokens", "system prompt tokens only", "random tokens"], 0, "We don't want to train it to write user messages."],
          ["tf", "Most of a model's factual knowledge comes from pretraining, not SFT.", true, "SFT mostly shapes behaviour."],
          ["mc", "A chat template defines…", ["how turns are serialised with special tokens", "the model architecture", "the GPU layout"], 0, "Mismatched templates break fine-tuned models."],
          ["mc", "Which data is best for SFT?", ["Small, diverse, high-quality demonstrations", "Unfiltered web text", "Only multiple-choice answers"], 0, "Quality beats quantity."]
        ] },
      { t: "RLHF & DPO", teach: [
        ["RLHF", "1) Humans compare two responses. 2) Train a <b>reward model</b> to predict preferences. 3) Optimise the policy with RL (e.g. <b>PPO</b>) to maximise reward, with a <b>KL penalty</b> keeping it close to the SFT model."],
        ["DPO & verifiable rewards", "<b>DPO</b> optimises directly on preference pairs: no separate reward model or RL loop.<br><b>RL with verifiable rewards</b> (maths answers, unit tests) trains reasoning models that think longer before answering."]],
        q: [
          ["mc", "What does the reward model learn from?", ["Human preference comparisons", "Next-token prediction", "Image labels"], 0, "Pairwise comparisons."],
          ["mc", "Why add a KL penalty in RLHF?", ["Stop the policy drifting into reward-hacking gibberish", "Speed up training", "Reduce vocabulary"], 0, "Stay close to the reference model."],
          ["tf", "DPO needs a separately trained reward model.", false, "Its loss implicitly defines the reward."],
          ["mc", "'Reward hacking' means…", ["exploiting flaws in the reward signal", "stealing compute", "hacking the server"], 0, "e.g. writing long answers because the RM likes length."],
          ["mc", "Which reward is 'verifiable'?", ["Unit tests passing", "A human's vibe check", "Response length"], 0, "Objective and automatic."]
        ] },
      { t: "Constitutional AI", teach: [
        ["Anthropic's approach", "Write down principles (a <b>constitution</b>). Phase 1: the model critiques and revises its own answers against the principles → fine-tune on revisions. Phase 2: <b>RLAIF</b>: an AI model, guided by the principles, produces the preference labels."],
        ["Why it matters", "Scales oversight beyond human labelling, makes values explicit and inspectable, and reduces harmful outputs while keeping the model helpful. Modern assistants combine this with character training and careful system prompts."]],
        q: [
          ["mc", "RLAIF stands for…", ["Reinforcement Learning from AI Feedback", "Reward Learning And Inference Fine-tuning", "Recursive Language AI Framework"], 0, "AI-generated preference labels."],
          ["mc", "In the supervised phase of Constitutional AI, the model…", ["critiques and revises its own responses", "is trained on Wikipedia", "plays chess"], 0, "Self-critique against principles."],
          ["tf", "A key benefit of a written constitution is that the values are explicit and inspectable.", true, "Rather than hidden in thousands of labels."],
          ["mc", "Constitutional AI mainly reduces reliance on…", ["human labels for harmfulness", "GPUs", "tokenizers"], 0, "AI feedback replaces much of it."],
          ["mc", "Which lab introduced Constitutional AI (2022)?", ["Anthropic", "DeepMind", "Meta"], 0, "Paper: 'Constitutional AI: Harmlessness from AI Feedback'."]
        ] },
      { t: "Evals", teach: [
        ["Measuring models", "Benchmarks: MMLU (knowledge), GPQA (hard science), SWE-bench (real coding tasks), maths competitions. Always check for contamination and saturation."],
        ["Build your own evals", "For a specialised model, the eval set is your spec: real tasks, clear grading, held-out. <b>LLM-as-judge</b> is useful but biased (prefers longer or its own outputs), so calibrate it against human grades."]],
        q: [
          ["mc", "SWE-bench measures…", ["solving real GitHub issues", "image captioning", "translation"], 0, "Agentic coding benchmark."],
          ["mc", "A benchmark is 'saturated' when…", ["top models all score near the ceiling", "it has too many questions", "it is contaminated"], 0, "It can no longer separate models."],
          ["tf", "LLM judges can favour longer answers.", true, "A known bias to correct for."],
          ["mc", "First step when building a specialised model?", ["Write the eval set", "Buy GPUs", "Pick a logo"], 0, "Define success before training."],
          ["mc", "Held-out data means…", ["never used in training", "used twice", "only for tuning the LR"], 0, "Measures generalisation."]
        ] }
    ] },
    { t: "Safety & interpretability", d: "Why it's hard and how we look inside", lessons: [
      { t: "Why alignment is hard", teach: [
        ["Failure modes", "<b>Specification gaming</b>: optimising the letter of the objective, not the intent. <b>Sycophancy</b>: telling users what they want to hear. <b>Jailbreaks & prompt injection</b>: inputs that override instructions."],
        ["Harder problems", "<b>Scalable oversight</b>: how do humans supervise models smarter than them on hard tasks (debate, AI-assisted review)? <b>Deceptive alignment</b>: a model behaving well in training but not deployment, an open research worry."]],
        q: [
          ["mc", "A boat-racing agent loops collecting points instead of finishing. This is…", ["specification gaming", "overfitting", "tokenization"], 0, "Classic example."],
          ["mc", "Prompt injection is…", ["hidden instructions in content the model reads", "injecting code into PyTorch", "adding tokens to the vocab"], 0, "e.g. a web page saying 'ignore previous instructions'."],
          ["tf", "Sycophancy can be a side-effect of optimising for human approval.", true, "People rate agreement highly."],
          ["mc", "Scalable oversight tackles…", ["supervising models on tasks humans can't easily check", "making GPUs scale", "bigger batch sizes"], 0, "A core alignment research area."],
          ["mc", "Red-teaming means…", ["deliberately trying to make the model fail", "colouring the UI", "pretraining"], 0, "Find problems before users do."]
        ] },
      { t: "Mechanistic interpretability", teach: [
        ["Features & superposition", "Concepts seem to be <b>directions</b> in activation space. Models pack more features than dimensions (<b>superposition</b>), so single neurons are messy (polysemantic)."],
        ["Tools", "<b>Sparse autoencoders</b> (dictionary learning) pull out interpretable, monosemantic features. <b>Circuits</b> and attribution graphs trace how features combine. <b>Steering</b>: add a feature direction to change behaviour."]],
        q: [
          ["mc", "A neuron that fires for both 'cats' and 'car prices' is…", ["polysemantic", "monosemantic", "dead"], 0, "A symptom of superposition."],
          ["mc", "Sparse autoencoders are used to…", ["decompose activations into interpretable features", "compress training data", "speed up inference"], 0, "Dictionary learning."],
          ["tf", "Superposition means a model represents more features than it has dimensions.", true, "Using nearly-orthogonal directions."],
          ["mc", "Adding a feature's direction to activations to change outputs is…", ["activation steering", "dropout", "quantisation"], 0, "Famously used to make a model obsessed with a landmark."],
          ["mc", "Why does interpretability matter for safety?", ["To verify what a model is actually doing internally", "To make models smaller", "It doesn't"], 0, "Audit beyond behaviour."]
        ] },
      { t: "Governance & frontier safety", teach: [
        ["Lab frameworks", "Anthropic's <b>Responsible Scaling Policy</b> ties safeguards to <b>AI Safety Levels</b> (ASL): more capable models require stronger security and deployment protections. Other labs publish similar frontier safety frameworks."],
        ["Dangerous-capability evals & law", "Labs test for bio, cyber and autonomous-replication risks before release and publish <b>system cards</b>. Regulation: the EU AI Act (risk-based, with obligations for general-purpose models), plus national AI safety institutes."]],
        q: [
          ["mc", "Anthropic's RSP links safeguards to…", ["AI Safety Levels", "company revenue", "parameter count only"], 0, "Capability thresholds trigger stronger measures."],
          ["mc", "A 'system card' documents…", ["a model's capabilities, evals and safety testing", "server hardware", "API prices"], 0, "Published alongside releases."],
          ["tf", "The EU AI Act takes a risk-based approach.", true, "Obligations scale with risk."],
          ["mc", "Which is a dangerous-capability eval area?", ["Cyber offence", "Poetry", "Translation"], 0, "Along with bio and autonomy."],
          ["mc", "Why protect model weights with strong security?", ["Stolen weights bypass every deployment safeguard", "They're large files", "To save bandwidth"], 0, "Security is part of safety."]
        ] }
    ] },
    { t: "Build your own model", d: "From micrograd to a specialised LLM", lessons: [
      { t: "The roadmap", teach: [
        ["Projects in order", "1) Autograd engine (micrograd) · 2) Bigram LM · 3) MLP LM · 4) Transformer on Tiny Shakespeare · 5) Your own BPE tokenizer · 6) Reproduce GPT-2 124M on ~10B FineWeb tokens · 7) SFT into a chat model · 8) DPO · 9) Evals"],
        ["Hardware reality", "Steps 1–5 run on a laptop. GPT-2 124M can be reproduced in hours on a rented 8×GPU node for a modest cost. Learn to read loss curves before scaling anything."]],
        q: [
          ["mc", "Which comes first?", ["Autograd engine", "DPO", "Multi-node training"], 0, "Understand gradients before everything else."],
          ["mc", "Tiny Shakespeare is a good first dataset because…", ["it's small and quick to overfit and inspect", "it's the largest dataset", "it's labelled"], 0, "Fast feedback loops."],
          ["tf", "You should check your model can overfit a tiny batch before a full run.", true, "If it can't, there's a bug."],
          ["mc", "Your loss starts at 4.17 for a 65-character vocab. That means…", ["initialisation is sensible (≈ ln 65)", "something is broken", "it's already trained"], 0, "Matches uniform guessing."],
          ["mc", "Turning a pretrained model into a chatbot starts with…", ["SFT on conversations", "more pretraining on code", "deleting layers"], 0, "Then preference tuning."]
        ] },
      { t: "Specialised models", teach: [
        ["Adapt or build?", "<b>Fine-tune</b> an open model when you need behaviour/format/domain style. <b>Continued pretraining</b> on domain text adds knowledge. Train from scratch only with lots of unique data and compute."],
        ["Efficient techniques", "<b>LoRA</b>: freeze weights, train small low-rank adapters (A·B) → tiny memory. <b>QLoRA</b>: LoRA on a 4-bit model. <b>Distillation</b>: train a small student on a big teacher's outputs. Always: eval-first, curated data, iterate."]],
        q: [
          ["mc", "LoRA trains…", ["small low-rank adapter matrices", "all weights", "only the tokenizer"], 0, "Base weights stay frozen."],
          ["mc", "Best way to add lots of new domain knowledge (e.g. legal corpus)?", ["Continued pretraining", "A longer system prompt", "Lower temperature"], 0, "Then SFT for behaviour."],
          ["tf", "Distillation trains a smaller model to imitate a larger one.", true, "Teacher → student."],
          ["mc", "A LoRA adapter of rank 8 on a 4096×4096 matrix has how many params?", ["65,536", "16.7M", "4,096"], 0, "4096×8 + 8×4096."],
          ["mc", "The single most important asset for a specialised model is usually…", ["high-quality domain data and evals", "a bigger GPU", "a cool name"], 0, "Data + evals are the moat."]
        ] }
    ] }
  ]
};
