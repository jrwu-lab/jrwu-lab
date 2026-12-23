<p align="center">
  <picture>
    <source media="(max-width: 767px)" srcset="assets/hero-mobile.svg" />
    <img src="assets/profile-banner.svg" alt="JsonW — Language, Algorithms, Vision" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>Build with language. Think in algorithms. Perceive with vision.</strong><br />
  以语言连接知识，以算法解决问题，以视觉理解世界。
</p>

<p align="center">
  <a href="https://jrwu-lab.github.io/jrwu-lab/"><strong>Enter the Interactive Lab ↗ · 进入交互研究空间</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/jrwu-lab/PPoll">PPoll / Public Code</a>
</p>

<p align="center">
  <picture>
    <source media="(max-width: 767px)" srcset="assets/workbench-mobile.svg" />
    <img src="assets/workbench.svg" alt="Animated workbench: retrieve context, reason carefully, evaluate what matters." width="100%" />
  </picture>
</p>

## 01 / Selected builds · 工程项目

### History RAG · 历史领域知识问答助手

<p align="center">
  <picture>
    <source media="(max-width: 767px)" srcset="assets/rag-system-mobile.svg" />
    <img src="assets/rag-system.svg" alt="History RAG architecture: semantic chunking, embedding, cosine retrieval, Cross-Encoder reranking, and prompt-based generation." width="100%" />
  </picture>
</p>

**Independent developer · 独立开发**

A domain-specific question-answering assistant that connects historical documents with language models through retrieval and evidence-aware prompts. I collected and cleaned source documents, applied semantic chunking, indexed text embeddings in a vector database, retrieved by cosine similarity, reranked with a **Cross-Encoder**, and fused the selected context into generation prompts.

围绕历史领域问答，完成**文献清洗、语义分块、向量建库、余弦召回、Cross-Encoder 重排与 Prompt 融合生成**，用检索到的史料为回答提供上下文依据。

### Housing Intelligence · 房价预测与租赁推荐

<p align="center">
  <picture>
    <source media="(max-width: 767px)" srcset="assets/fusion-system-mobile.svg" />
    <img src="assets/fusion-system.svg" alt="Housing pipeline: feature engineering, LightGBM-CNN fusion, baseline comparison, Bayesian tuning, user profiling and weighted recommendation." width="100%" />
  </picture>
</p>

**Independent developer · 独立开发**

A **LightGBM–CNN** model for housing-price prediction across Beijing, Shanghai, Guangzhou, and Shenzhen, paired with profile-based rental matching. The work spans heterogeneous-data cleaning, geographic and property-feature engineering, LightGBM / MLP / CNN baselines, Bayesian hyperparameter tuning, model fusion, and weighted recommendation.

面向北上广深房源数据，构建**特征工程 → LightGBM 表征 → CNN 非线性学习**的预测路径，并结合用户画像与加权评分完成租赁推荐。

[Explore the architectures in the interactive lab ↗ · 查看交互架构](https://jrwu-lab.github.io/jrwu-lab/#builds)

## 02 / Research ledger · 研究进展

<p align="center">
  <picture>
    <source media="(max-width: 767px)" srcset="assets/research-ledger-mobile.svg" />
    <img src="assets/research-ledger.svg" alt="PPoll: ICDM 2026, second author. Geometry-guided cascaded perception: manuscript in preparation, co-first author." width="100%" />
  </picture>
</p>

| Work · 研究 | Role · 身份 | Status · 状态 |
| --- | --- | --- |
| **[PPoll: A Hierarchically Annotated Multi-Crop Benchmark for Robotized Precise Pollination](https://github.com/jrwu-lab/PPoll)** | Second author · 第二作者 | **ICDM 2026 · Published** |
| **A Geometry-Guided Cascaded Pollination Perception Model** | Co-first author · 共同第一作者 | **Manuscript in preparation · 准备投稿** |

<details>
<summary><strong>Research notes · 研究内容与论文状态</strong></summary>

**PPoll** links flower bounding boxes, stigma polygon masks, and verified pollination points. It includes **Standard / Challenging** evaluation protocols and task-specific strict metrics including **EIoU, AbsDist, and StriPCK**, with representative baselines such as YOLO and RT-DETR. The public code repository is linked above; the paper link will be added when indexing becomes available (expected January 2027).

**Geometry-guided cascaded perception** connects high-recall flower detection, box-conditioned stigma segmentation with mask-based candidate rejection, and morphology-adaptive point generation without a separately trained keypoint head. The manuscript extends evaluation to **PPoll-v2**, visual degradation, and species-disjoint transfer. Target journal: *Computers and Electronics in Agriculture*.

PPoll 为已发表工作；几何引导级联感知模型目前正在准备投稿。论文链接及新工作的代码会在可以公开时补充。

</details>

## 03 / Capabilities · 技术与方法

<p align="center">
  <picture>
    <source media="(max-width: 767px)" srcset="assets/capabilities-mobile.svg" />
    <img src="assets/capabilities.svg" alt="Capability map across Python and C/C++, RAG, LightGBM, CNN, PyTorch, Transformers, computer vision, annotation, training, and evaluation." width="100%" />
  </picture>
</p>

<p align="center">
  <img src="assets/stack-python.svg" alt="Python" width="30%" />
  <img src="assets/stack-pytorch.svg" alt="PyTorch" width="30%" />
  <img src="assets/stack-huggingface.svg" alt="Transformers" width="30%" /><br />
  <img src="assets/stack-numpy.svg" alt="NumPy" width="30%" />
  <img src="assets/stack-opencv.svg" alt="OpenCV" width="30%" />
  <img src="assets/stack-ultralytics.svg" alt="Ultralytics" width="30%" />
</p>

`Python` · `C / C++` · `PyTorch` · `Transformers` · `LightGBM` · `CNN` · `LLM` · `RAG` · `Embeddings` · `Vector Search` · `Cross-Encoder` · `AnyLabeling` · `VS Code` · `Codex`

<p align="center">
  <picture>
    <source media="(max-width: 767px)" srcset="assets/next-horizon-mobile.svg" />
    <img src="assets/next-horizon.svg" alt="Next horizon: a learning roadmap in model fine-tuning, agents, RAG evaluation and inference deployment." width="100%" />
  </picture>
</p>

**Next horizon · 进阶路线** — LoRA / QLoRA / SFT · Agent & Tool Calling · RAG Evaluation · FastAPI / Docker / vLLM。以上为持续学习与实践规划。

## 04 / Milestones · 持续积累

<p align="center">
  <picture>
    <source media="(max-width: 767px)" srcset="assets/milestones-mobile.svg" />
    <img src="assets/milestones.svg" alt="Milestones: provincial competition awards, provincial innovation project, postgraduate recommendation, outstanding graduate, and four years of first-class scholarships." width="100%" />
  </picture>
</p>

<details>
<summary><strong>Selected recognitions · 竞赛与荣誉</strong></summary>

- **2025** — Lanqiao Cup, provincial second prize · 蓝桥杯程序设计大赛省级二等奖
- **2024** — College Mathematics Competition, provincial second prize · 大学生数学竞赛省级二等奖
- **2024** — Provincial innovation and entrepreneurship project approval · 大学生创新创业项目省级立项
- **2026** — Outstanding graduate · 优秀毕业生
- **2025** — Postgraduate recommendation eligibility · 获得推免资格
- **Four consecutive years** — University first-class scholarship · 连续四年校级一等奖学金

</details>

## 05 / Beyond the lab · 研究之外

**WeChat / 微信：`a2962195435`** · [Interactive Lab / 交互主页](https://jrwu-lab.github.io/jrwu-lab/)

Basketball 🏀 · Table tennis 🏓 · Stay curious, keep building.

> 人一能之，己百之；人十能之，己千之。
>
> Read deeply. Build carefully. Keep the experiment reproducible.

<p align="center">
  <img src="assets/closing.svg" alt="Stay curious. Build with intent." width="100%" />
</p>

<p align="center"><sub>Original animated artwork · 中英双语 · Responsive layouts · <a href="https://jrwu-lab.github.io/jrwu-lab/">JsonW Interactive Lab ↗</a></sub></p>
